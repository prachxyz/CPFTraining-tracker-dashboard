import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { calculateStats } from '../utils/statsCalculator';
import StatusPieChart from '../components/charts/StatusPieChart';
import StatusBadge from '../components/ui/StatusBadge';
import DataTable from '../components/ui/DataTable';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { formatDate, daysDiff } from '../utils/dateHelpers';
import { Search } from 'lucide-react';

function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debouncedValue;
}

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, enrollments, activeEmployees, loading } = useData();
  const [tab, setTab] = useState('done');
  const [search, setSearch] = useState('');
  const [filterBU, setFilterBU] = useState('All');
  const debouncedSearch = useDebounce(search);

  const activeCourses = courses.filter(c => c.Course_Status === 'Active');
  const course = courses.find(c => c.Course_ID === courseId) || activeCourses[0];

  const courseEnrollments = useMemo(
    () => enrollments.filter(e => e.Course_ID === (course?.Course_ID)),
    [enrollments, course]
  );

  const stats = calculateStats(courseEnrollments);
  const bus = ['All', ...new Set(activeEmployees.map(e => e.BU))];

  const enriched = useMemo(() =>
    courseEnrollments.map(enrl => {
      const emp = activeEmployees.find(e => e.Employee_ID === enrl.Employee_ID);
      return { ...enrl, Full_Name: emp?.Full_Name || enrl.Employee_ID, BU: emp?.BU || '-' };
    }),
    [courseEnrollments, activeEmployees]
  );

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return enriched.filter(r => {
      const matchBU = filterBU === 'All' || r.BU === filterBU;
      const matchSearch = !q || r.Full_Name.toLowerCase().includes(q) || r.Employee_ID.toLowerCase().includes(q);
      return matchBU && matchSearch;
    });
  }, [enriched, debouncedSearch, filterBU]);

  const doneRows = filtered.filter(r => r.Status === 'Completed');
  const notDoneRows = filtered.filter(r => r.Status !== 'Completed');

  const doneColumns = [
    { key: 'Full_Name', label: 'ชื่อ-นามสกุล' },
    { key: 'BU', label: 'BU' },
    { key: 'Completion_Date', label: 'วันที่เรียนจบ', render: v => formatDate(v) },
    { key: 'Score', label: 'คะแนน', render: v => v ? <span className="font-medium">{v}</span> : '-' },
  ];

  const notDoneColumns = [
    { key: 'Full_Name', label: 'ชื่อ-นามสกุล' },
    { key: 'BU', label: 'BU' },
    { key: 'Status', label: 'สถานะ', render: v => <StatusBadge status={v} showThai /> },
    { key: 'Deadline', label: 'กำหนด', render: v => formatDate(v) },
    {
      key: 'Deadline', label: 'วันที่เกิน',
      render: (v, row) => {
        if (row.Status !== 'Overdue') return '-';
        const d = daysDiff(v);
        return d ? <span className="text-red-500 font-medium">{d} วัน</span> : '-';
      }
    },
  ];

  if (loading) return <LoadingSpinner />;
  if (!course) return <p className="text-center text-gray-400 py-20">ไม่พบข้อมูลคอร์ส</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{course.Course_Name}</h1>
          <p className="text-sm text-gray-500 mt-1">Course ID: {course.Course_ID}</p>
        </div>
        <select
          value={course.Course_ID}
          onChange={e => navigate(`/course/${e.target.value}`)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
        >
          {activeCourses.map(c => <option key={c.Course_ID} value={c.Course_ID}>{c.Course_Name}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Course Info */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-3">
          <h2 className="text-base font-semibold text-gray-800">ข้อมูลคอร์ส</h2>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><p className="text-gray-400">Target BU</p><p className="font-medium text-gray-800">{course.Target_BU}</p></div>
            <div><p className="text-gray-400">ระยะเวลา</p><p className="font-medium text-gray-800">{course.Deadline_Days} วัน</p></div>
            <div><p className="text-gray-400">ต่ออายุทุก</p><p className="font-medium text-gray-800">{course.Renewal_Months} เดือน</p></div>
            <div><p className="text-gray-400">สถานะ</p><StatusBadge status={course.Course_Status} /></div>
            <div className="col-span-2">
              <p className="text-gray-400">ลิงก์คอร์ส</p>
              <a href={course.Course_URL} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline text-xs break-all">{course.Course_URL}</a>
            </div>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-2">สัดส่วนผู้เรียน</h2>
          <StatusPieChart stats={stats} donut={true} />
        </div>
      </div>

      {/* Tabs + Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 pt-4 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex gap-1">
            {[['done', `เรียนแล้ว (${doneRows.length})`], ['notdone', `ยังไม่เรียน/Overdue (${notDoneRows.length})`]].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === key ? 'text-blue-700 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 pb-3 md:pb-0">
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                placeholder="ค้นหาชื่อ..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
              />
            </div>
            <select
              value={filterBU}
              onChange={e => setFilterBU(e.target.value)}
              className="border border-gray-300 rounded-lg px-2.5 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {bus.map(bu => <option key={bu} value={bu}>{bu}</option>)}
            </select>
          </div>
        </div>
        <DataTable
          columns={tab === 'done' ? doneColumns : notDoneColumns}
          data={tab === 'done' ? doneRows : notDoneRows}
          emptyMessage="ไม่มีรายการ"
        />
      </div>
    </div>
  );
}
