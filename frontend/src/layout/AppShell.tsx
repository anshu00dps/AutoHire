import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { AskBar } from './AskBar';
import { ApplyFlowModal } from '../components/ApplyFlowModal';

export function AppShell() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-bg text-text">
      <Sidebar />
      <div className="relative flex min-w-0 flex-1 flex-col">
        <AskBar />
        <div className="flex-1 overflow-y-auto px-10 pb-15 pt-7.5">
          <Outlet />
        </div>
      </div>
      <ApplyFlowModal />
    </div>
  );
}
