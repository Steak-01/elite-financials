import { createBrowserRouter } from 'react-router'
import Root from '../layouts/Root'
import AppLayout from '../layouts/AppLayout'
import LandingPage from '../pages/LandingPage'
import DashboardPage from '../pages/DashboardPage'
import ApplyPage from '../pages/ApplyPage'
import ApplicationsPage from '../pages/ApplicationsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      {
        path: 'app',
        Component: AppLayout,
        children: [
          { index: true, Component: DashboardPage },
          { path: 'dashboard', Component: DashboardPage },
          { path: 'apply', Component: ApplyPage },
          { path: 'applications', Component: ApplicationsPage },
        ],
      },
    ],
  },
])
