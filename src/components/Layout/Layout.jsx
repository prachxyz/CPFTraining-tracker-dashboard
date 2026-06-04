import TopNav from './TopNav';
import Breadcrumbs from './Breadcrumbs';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav />
      <Breadcrumbs />
      <main className="max-w-screen-xl mx-auto px-4 md:px-6 py-6">
        {children}
      </main>
    </div>
  );
}
