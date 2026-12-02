import {useState} from 'react'
import '../auth/auth.form.scss'
import { useNavigate, Link } from 'react-router'
import {useAuth} from "../hooks/useAuth.js"

const Login = () => {

  const{loading , handleLogin} = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) =>{
    e.preventDefault()

    const success = await handleLogin({email, password})

    if (success) {
      navigate("/")
    }
  }

  return (
    <main className="auth-page">
      <section className="form-container" aria-labelledby="login-heading">
        <h1 id="login-heading">Login To AI Resume</h1>
        <form onSubmit={handleSubmit} aria-busy={loading}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <div className="auth-input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="1.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                id="email"
                name="email"
                placeholder="Please enter your email"
                autoComplete="email"
                required
              />
            </div>
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="auth-input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
                <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                id="password"
                name="password"
                placeholder="Please enter your password"
                autoComplete="current-password"
                required
              />
            </div>
          </div>
          <button className="button primary-button auth-submit" type="submit" disabled={loading}>
            {loading && <span className="auth-spinner" aria-hidden="true" />}
            <span>{loading ? "Signing you in..." : "Log in"}</span>
          </button>
        </form>
        <p className="auth-switch">Don't have an account? <Link to="/register">Sign up</Link></p>
      </section>
    </main>
  )
}

export default Login
