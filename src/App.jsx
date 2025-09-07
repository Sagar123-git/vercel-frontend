import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Shared components
import Navbar from './components/shared/Navbar.jsx'

// Auth components
import Login from './components/auth/Login.jsx'
import Signup from './components/auth/Signup.jsx'

// Main pages
import Home from './components/Home.jsx'
import Jobs from './components/Jobs.jsx'
import Browse from './components/Browse.jsx'
import Profile from './components/Profile.jsx'
import JobDescription from './components/JobDescription.jsx'

// Admin components
import Companies from './components/admin/Companies.jsx'
import CompanyCreate from './components/admin/CompanyCreate.jsx'
import CompanySetup from './components/admin/CompanySetup.jsx'
import AdminJobs from './components/admin/AdminJobs.jsx'
import PostJob from './components/admin/PostJob.jsx'
import Applicants from './components/admin/Applicants.jsx'
import ProtectedRoute from './components/admin/ProtectedRoute.jsx'
