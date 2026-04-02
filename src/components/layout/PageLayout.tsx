import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import CreateRewardModal from '../organisms/CreateRewardModal';

const PageLayout: React.FC = () => {
  return (
    <div className="bg-white flex w-full h-screen min-h-[832px] overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col relative h-full overflow-y-auto">
        <TopNav />
        <main className="flex-1 relative flex flex-col items-center">
          <Outlet />
        </main>
      </div>
      <CreateRewardModal />
    </div>
  );
};

export default PageLayout;
