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
    ],
  },
]);
