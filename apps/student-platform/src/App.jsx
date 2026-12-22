
import { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import CourseDetailsPage from './pages/CourseDetailsPage'
import DashboardOverview from './pages/dashboard/DashboardOverview'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
        <Route path="/dashboard" element={<DashboardOverview />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
