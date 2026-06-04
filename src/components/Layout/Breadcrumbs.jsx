import { Link, useLocation, useParams } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

function useCrumbs() {
  const location = useLocation();
  const params = useParams();
  const parts = location.pathname.split('/').filter(Boolean);

  const crumbs = [{ label: 'Overview', to: '/' }];

  if (parts[0] === 'bu' && params.buName) {
    crumbs.push({ label: 'By BU', to: `/bu/${params.buName}` });
    crumbs.push({ label: params.buName });
  } else if (parts[0] === 'course' && params.courseId) {
    crumbs.push({ label: 'By Course', to: `/course/${params.courseId}` });
    crumbs.push({ label: params.courseId });
  } else if (parts[0] === 'employee' && params.employeeId) {
    crumbs.push({ label: 'By Employee', to: `/employee/${params.employeeId}` });
    crumbs.push({ label: params.employeeId });
  }

  return crumbs;
}

export default function Breadcrumbs() {
  const crumbs = useCrumbs();
  if (crumbs.length <= 1) return null;

  return (
    <nav className="max-w-screen-xl mx-auto px-4 md:px-6 py-2 flex items-center gap-1 text-sm text-gray-500">
      <Home size={13} className="shrink-0" />
      {crumbs.map((c, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight size={13} className="text-gray-300" />
          {c.to && i < crumbs.length - 1 ? (
            <Link to={c.to} className="hover:text-blue-600 transition-colors">{c.label}</Link>
          ) : (
            <span className="text-gray-900 font-medium">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
