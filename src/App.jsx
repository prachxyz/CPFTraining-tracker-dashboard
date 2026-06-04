import { HashRouter, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout/Layout';
import Overview from './pages/Overview';
import BUDetail from './pages/BUDetail';
import CourseDetail from './pages/CourseDetail';
import EmployeeDetail from './pages/EmployeeDetail';

export default function App() {
  return (
    <HashRouter>
      <DataProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/bu/:buName" element={<BUDetail />} />
            <Route path="/course/:courseId" element={<CourseDetail />} />
            <Route path="/employee/:employeeId" element={<EmployeeDetail />} />
          </Routes>
        </Layout>
      </DataProvider>
    </HashRouter>
  );
}
