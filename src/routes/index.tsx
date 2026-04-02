import { createBrowserRouter, Navigate } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import GamificationPage from '../pages/GamificationPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PageLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/campaigns" replace />,
      },
      {
        path: 'campaigns',
        element: <GamificationPage />,
      },
      {
        path: '*',
        element: (
          <div className="flex-1 flex items-center justify-center text-[#616161] font-['Inter',sans-serif] text-[16px]">
            Page Not Found
          </div>
        ),
      },
    ],
  },
]);
