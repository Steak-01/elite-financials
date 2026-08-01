import { Outlet } from 'react-router'
import { AuthProvider } from '../context/AuthContext'
import LoginModal from '../components/LoginModal'
import Nav from '../components/Nav'

export default function Root() {
  return (
    <AuthProvider>
      <Nav />
      <LoginModal />
      <Outlet />
    </AuthProvider>
  )
}
