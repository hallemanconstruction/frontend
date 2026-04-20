'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useClientAuth } from '../../hooks/useClientAuth'

export default function PortalLoginPage() {
  const { login } = useClientAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const success = await login({ email, password })
    if (success) {
      router.push('/portal/dashboard')
    } else {
      setError('Invalid email or password. Please try again.')
    }

    setLoading(false)
  }

  return (
    <div className="portal-login-page">
      <div className="portal-login-card">
        <div className="portal-login-header">
          <h1 className="portal-login-title">Client Portal</h1>
          <p className="portal-login-subtitle">Halleman Construction LLC</p>
        </div>

        <form onSubmit={handleSubmit} className="portal-login-form">
          {error && <div className="portal-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Your password"
              required
            />
          </div>

          <button type="submit" className="portal-login-btn" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="portal-login-help">
          Need access? Contact us at{' '}
          <a href="mailto:josh@hallemanconstructionllc.com">
            josh@hallemanconstructionllc.com
          </a>
        </p>
      </div>
    </div>
  )
}