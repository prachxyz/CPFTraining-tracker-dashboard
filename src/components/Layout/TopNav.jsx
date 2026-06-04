import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, RefreshCw, Users, LayoutDashboard, BookOpen, User } from 'lucide-react';
import { useData } from '../../context/DataContext';

const navLinks = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/bu/Finance', label: 'By BU', icon: Users },
  { to: '/course/CRS001', label: 'By Course', icon: BookOpen },
  { to: '/employee/EMP001', label: 'By Employee', icon: User },
];

export default function TopNav() {
  const { lastUpdated, refresh, loading, isMockMode } = useData();
  const location = useLocation();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-14 gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg">
              <GraduationCap size={18} />
            </div>
            <span className="font-semibold text-gray-900 text-base">Training Tracker</span>
            {isMockMode && (
              <span className="hidden md:inline text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">Demo</span>
            )}
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith('/' + to.split('/')[1]);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    active ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {lastUpdated && (
              <span className="hidden lg:block text-xs text-gray-400">อัปเดต: {lastUpdated}</span>
            )}
            <button
              onClick={refresh}
              disabled={loading}
              title="Refresh ข้อมูล"
              className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <nav className="md:hidden flex gap-1 pb-2 overflow-x-auto">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith('/' + to.split('/')[1]);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  active ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={13} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
