import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from './layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { JobExplorer } from './pages/JobExplorer';
import { JobDetails } from './pages/JobDetails';
import { Applications } from './pages/Applications';
import { ResumeManager } from './pages/ResumeManager';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { ToastProvider } from './context/ToastContext';
import { ApplyFlowProvider } from './context/ApplyFlowContext';

export default function App() {
  return (
    <ToastProvider>
      <ApplyFlowProvider>
        <HashRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<Dashboard />} />
              <Route path="explorer" element={<JobExplorer />} />
              <Route path="jobs/:id" element={<JobDetails />} />
              <Route path="applications" element={<Applications />} />
              <Route path="resumes" element={<ResumeManager />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </HashRouter>
      </ApplyFlowProvider>
    </ToastProvider>
  );
}
