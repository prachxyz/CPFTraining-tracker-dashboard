import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { calculateStats } from '../utils/statsCalculator';
import StatCard from '../components/ui/StatCard';
import BUBarChart from '../components/charts/BUBarChart';
import DataTable from '../components/ui/DataTable';
import StatusBadge from '../components/ui/StatusBadge';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Users, BookOpen, CheckCircle, AlertCircle } from 'lucide-react';

const BU_LIST = ['Finance', 'IT', 'HR', 'Sales'];

export default function BUDetail() {
  const { buName } = useParams();
  const navigate = useNavigate();
  const { activeEmployees, courses, enrollments, loading } = useData();

  const currentBU = BU_LIST.includes(buName) ? buName : BU_LIST[0];

  const buEmployees = activeEmployees.filter(e => e.BU === currentBU);
  const buEmpIds = buEmployees.map(e => e.Employee_ID);
  const buEnrollments = enrollments.filter(e => buEmpIds.includes(e.Employee_ID));

  const stats = calculateStats(buEnrollments);

  const coursePassData = courses
    .filter(c => c.Course_Status === 'Active' && (c.Target_BU === 'All' || c.Target_BU.split(',').map(s => s.trim()).includes(currentBU)))
    .map(course => {
      const ce = buEnrollments.filter(e => e.Course_ID === course.Course_ID);
      const s = calculateStats(ce);
      return { bu: course.Course_Name.length > 20 ? course.Course_Name.slice(0, 20) + '…' : course.Course_Name, passRate: s.passRate, total: s.total };
    })
    .filter(d => d.total > 0);

  const tableData = buEmployees.map(emp => {
    const empEnrollments = buEnrollments.filter(e => e.Employee_ID === emp.Employee_ID);
    const completed = empEnrollments.filter(e => e.Status === 'Completed').length;
    const overdue = empEnrollments.filter(e => e.Status === 'Overdue').length;
    return { ...emp, completed, overdue, total: empEnrollments.length };
  });

  const columns = [
    { key: 'Full_Name', label: 'ชื่อ-นามสกุล' },
    { key: 'Department', label: 'แผนก' },
    { key: 'Email', label: 'Email', render: v => <span className="text-gray-500 text-xs">{v}</span> },
    { key: 'completed', label: 'ผ่านแล้ว', render: v => <span className="font-medium text-emerald-600">{v}</span> },
    { key: 'overdue', label: 'เกินกำหนด', render: v => v > 0 ? <span className="font-medium text-red-500">{v}</span> : <span className="text-gray-400">0</span> },
    { key: 'total', label: 'ทั้งหมด' },
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">BU: {currentBU}</h1>
          <p className="text-sm text-gray-500 mt-1">สถานะการเรียนของพนักงานใน {currentBU}</p>
        </div>
        <select
          value={currentBU}
          onChange={e => navigate(`/bu/${e.target.value}`)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-48"
        >
          {BU_LIST.map(bu => <option key={bu} value={bu}>{bu}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="พนักงาน" value={buEmployees.length} icon={Users} color="blue" />
        <StatCard title="Enrollments" value={stats.total} icon={BookOpen} color="gray" />
        <StatCard title="ผ่านแล้ว" value={`${stats.passRate}%`} icon={CheckCircle} color="green" subtitle={`${stats.completed} รายการ`} />
        <StatCard title="เกินกำหนด" value={`${stats.overdueRate}%`} icon={AlertCircle} color="red" subtitle={`${stats.overdue} รายการ`} />
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">% ผ่านแต่ละคอร์สใน {currentBU}</h2>
        <BUBarChart data={coursePassData} />
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-800">รายชื่อพนักงาน</h2>
        </div>
        <DataTable
          columns={columns}
          data={tableData}
          onRowClick={row => navigate(`/employee/${row.Employee_ID}`)}
          emptyMessage="ไม่มีพนักงานใน BU นี้"
        />
      </div>
    </div>
  );
}
