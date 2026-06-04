import { useData } from '../context/DataContext';
import { calculateStats, getLowestPassCourses } from '../utils/statsCalculator';
import StatCard from '../components/ui/StatCard';
import StatusPieChart from '../components/charts/StatusPieChart';
import BUBarChart from '../components/charts/BUBarChart';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Users, BookOpen, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <AlertCircle size={40} className="text-red-400" />
      <p className="text-gray-600 font-medium">{message}</p>
      <button onClick={onRetry} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
        <RefreshCw size={14} /> ลองใหม่
      </button>
    </div>
  );
}

export default function Overview() {
  const { activeEmployees, courses, enrollments, loading, error, refresh } = useData();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  const stats = calculateStats(enrollments);

  const buStatsData = (() => {
    const bus = [...new Set(activeEmployees.map(e => e.BU))];
    return bus.map(bu => {
      const buEmpIds = activeEmployees.filter(e => e.BU === bu).map(e => e.Employee_ID);
      const buEnrollments = enrollments.filter(e => buEmpIds.includes(e.Employee_ID));
      const s = calculateStats(buEnrollments);
      return { bu, passRate: s.passRate };
    });
  })();

  const lowestCourses = getLowestPassCourses(enrollments, courses);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">ภาพรวมทั้งองค์กร</h1>
        <p className="text-sm text-gray-500 mt-1">สรุปสถานะการเรียนคอร์สบังคับของพนักงาน</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="พนักงาน Active" value={activeEmployees.length} icon={Users} color="blue" subtitle="คน" />
        <StatCard title="Enrollments ทั้งหมด" value={stats.total} icon={BookOpen} color="gray" subtitle="รายการ" />
        <StatCard title="ผ่านแล้ว" value={`${stats.passRate}%`} icon={CheckCircle} color="green" subtitle={`${stats.completed} / ${stats.total} รายการ`} />
        <StatCard title="เกินกำหนด" value={`${stats.overdueRate}%`} icon={AlertCircle} color="red" subtitle={`${stats.overdue} รายการ`} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">สัดส่วนสถานะการเรียน</h2>
          <StatusPieChart stats={stats} />
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">% ผ่านแต่ละ BU</h2>
          <BUBarChart data={buStatsData} />
        </div>
      </div>

      {/* Lowest Pass Rate Courses */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">คอร์สที่มีอัตราผ่านต่ำสุด (Top 3)</h2>
        {lowestCourses.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-6">ไม่มีข้อมูล</p>
        ) : (
          <div className="space-y-4">
            {lowestCourses.map(course => (
              <div key={course.Course_ID}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700 truncate">{course.Course_Name}</span>
                  <span className="text-sm font-semibold text-gray-900 ml-3 shrink-0">{course.passRate}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${course.passRate >= 80 ? 'bg-emerald-500' : course.passRate >= 50 ? 'bg-amber-400' : 'bg-red-500'}`}
                    style={{ width: `${course.passRate}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">{course.completed} / {course.total} คน ผ่านแล้ว</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
