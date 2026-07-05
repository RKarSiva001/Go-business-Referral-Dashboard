import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signIn } from '../../services/authApi'
import { useAuth } from '../../context/AuthContext/AuthContext'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import './LoginForm.css'

const LoginForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const responseJson = await signIn(email, password)
      const token = responseJson.data.token
      login(token)
      navigate('/')
    } catch (err) {
      const message =
        err.response?.data?.message || 'Invalid email or password'
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="login-form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="login-form-field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <ErrorMessage message={error} />

      <button type="submit" className="login-form-submit" disabled={isSubmitting}>
        Sign in
      </button>
    </form>
  )
}

export default LoginForm