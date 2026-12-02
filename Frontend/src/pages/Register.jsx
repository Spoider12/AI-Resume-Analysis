import {useState} from 'react'
import {useNavigate, Link} from 'react-router'
import { useAuth } from '../hooks/useAuth'
import '../auth/auth.form.scss'
const Register = () => {
  const navigate  = useNavigate()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const {loading, handleRegister} = useAuth()
    const handleSubmit =  async(e) =>{
    e.preventDefault();
    const result = await handleRegister({username,email,password})
    if (result === true) {
      navigate("/")
    } else if (result === "already-exists") {
      navigate("/login")
    }
    }
  return (
    <main className="auth-page">
      <section className="form-container" aria-labelledby="register-heading">
        <h1 id="register-heading">Sign up to AI Resume</h1>
        <form onSubmit={handleSubmit} aria-busy={loading}>
          <div className="input-group">
            <label htmlFor="username">Full Name</label>
            <div className="auth-input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm-7 8.5a7 7 0 0 1 14 0" />
              </svg>
              <input
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                type="text"
                id="username"
                name="username"
                placeholder="Please enter your full name"
                autoComplete="name"
                required
              />
            </div>
          </div>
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
                autoComplete="new-password"
                required
              />
            </div>
          </div>
          <button className="button primary-button auth-submit" type="submit" disabled={loading}>
            {loading && <span className="auth-spinner" aria-hidden="true" />}
            <span>{loading ? "Creating your account..." : "Create an account"}</span>
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </section>
    </main>
  )
}

export default Register
