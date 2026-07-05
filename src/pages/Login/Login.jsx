import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext/AuthContext'
import LoginForm from '../../components/LoginForm/LoginForm'
import './Login.css'

const Login = () => {
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    document.title = 'Sign In — Go Business'
  }, [])

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-brand">Go Business</h1>
        <p className="login-tagline">Sign in to open your referral dashboard.</p>
        <LoginForm />
      </div>
    </div>
  )
}

export default Login