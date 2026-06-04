import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { calculateStats } from '../utils/statsCalculator';
import StatCard from '../components/ui/StatCard';
import StatusBadge from '../components/ui/StatusBadge';
import DataTable from '../components/ui/DataTable';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { formatDate } from '../utils/dateHelpers';
import { CheckCircle, Clock, AlertCircle, Mail, Building2, User } from 'lucide-react';

export default function EmployeeDetail() {
  const { employeeId } = useParams();
  const navigate = useNavigate();
  const { employees, courses, enrollments, loading } = useData();

  const employee = employees.find(e => e.Employee_ID === employeeId);
  const manager = employee?.Manager_ID ? employees.find(e => e.Employee_ID === employee.Manager_ID) : null;
  const empEnrollments = enrollments.filter(e => e.Employee_ID === employeeId);

  const stats = calculateStats(empEnrollments);

  const tableData = empEnrollments.map(enrl => {
    const course = courses.find(c => c.Course_ID === enrl.Course_ID);
    return { ...enrl, Course_Name: course?.Course_Name || enrl.Course_ID };
  });

  const columns = [
    {
      key: 'Course_Name', label: 'คอร์ส',
      render: (v, row) => (
        <button onClick={() => navigate(`/course/${row.Course_ID}`)} className="text-blue-600 hover:underline font-medium text-left">
          {v}
        </button>
      )
    },
    { key: 'Assigned_Date', label: 'วันที่ assign', render: v => formatDate(v) },
    { key: 'Deadline', label: 'กำหนดส่ง', render: v => formatDate(v) },
    { key: 'Completion_Date', label: 'วันที่เรียนจบ', render: v => formatDate(v) },
    { key: 'Status', label: 'สถานะ', render: v => <StatusBadge status={v} showThai /> },
    { key: 'Next_Due_Date', label: 'ต่ออายุถัดไป', render: v => formatDate(v) },
  ];

  if (loading) return <LoadingSpinner />;
  if (!employee) return (
    <div className="text-center py-20">
      <p className="text-gray-400">ไม่พบข้อมูลพนักงาน</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Profile Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex items-center justify-center md:justify-start">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-2xl font-bold shrink-0">
              {employee.Full_Name.charAt(0)}
            </div>
          </div>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-400">ชื่อ-นามสกุล</p>
              <p className="font-semibold text-gray-900 text-base">{employee.Full_Name}</p>
              <p className="text-gray-500 text-xs mt-0.5">{employee.Employee_ID}</p>
            </div>
            <div>
              <p className="text-gray-400 flex items-center gap-1"><Mail size={12} /> อีเมล</p>
              <p className="font-medium text-gray-700">{employee.Email}</p>
            </div>
            <div>
              <p className="text-gray-400 flex items-center gap-1"><Building2 size={12} /> BU / แผนก</p>
              <p className="font-medium text-gray-700">{employee.BU}</p>
              <p className="text-gray-500 text-xs">{employee.Department}</p>
            </div>
            <div>
              <p className="text-gray-400 flex items-center gap-1"><User size={12} /> Manager</p>
              {manager ? (
                <button onClick={() => navigate(`/employee/${manager.Employee_ID}`)} className="font-medium text-blue-600 hover:underline">
                  {manager.Full_Name}
                </button>
              ) : <p className="text-gray-400">-</p>}
            </div>
            <div>
              <p className="text-gray-400">HRBP</p>
              <p className="font-medium text-gray-700 text-xs">{employee.HRBP_Email}</p>
            </div>
            <div>
              <p className="text-gray-400">สถานะพนักงาน</p>
              <StatusBadge status={employee.Status} />
            </div>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard title="ผ่านแล้ว" value={stats.completed} icon={CheckCircle} color="green" subtitle={`จาก ${stats.total} คอร์ส`} />
        <StatCard title="กำลังเรียน" value={stats.inProgress} icon={Clock} color="yellow" />
        <StatCard title="เกินกำหนด" value={stats.overdue} icon={AlertCircle} color="red" />
      </div>

      {/* Course Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-800">คอร์สทั้งหมด ({empEnrollments.length})</h2>
        </div>
        <DataTable columns={columns} data={tableData} emptyMessage="ยังไม่มีคอร์สที่ assign" />
      </div>
    </div>
  );
}
