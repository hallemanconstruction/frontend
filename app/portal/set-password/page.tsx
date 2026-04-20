'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { clientAuthApi } from '../../lib/api'

export default function SetPasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get('token') ?? ''

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!token) router.push('/portal/login')
  }, [token])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      await clientAuthApi.setPassword(token, password)
      setSuccess(true)
      setTimeout(() => router.push('/portal/login'), 2500)
    } catch {
      setError('This invite link is invalid or has expired. Please contact us for a new link.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="portal-login-page">
        <div className="portal-login-card">
          <h1 className="portal-login-title">Password Set!</h1>
          <p style={{ color: '#9ca3af', textAlign: 'center', marginTop: '1rem' }}>
            Your portal access is ready. Redirecting to login...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="portal-login-page">
      <div className="portal-login-card">
        <div className="portal-login-header">
          <h1 className="portal-login-title">Set Your Password</h1>
          <p className="portal-login-subtitle">Create a password to access your client portal</p>
        </div>

        <form onSubmit={handleSubmit} className="portal-login-form">
          {error && <div className="portal-error">{error}</div>}

          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Minimum 8 characters"
              required
              minLength={8}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="form-input"
              placeholder="Repeat your password"
              required
            />
          </div>

          <button type="submit" className="portal-login-btn" disabled={loading}>
            {loading ? 'Setting Password...' : 'Set Password & Access Portal'}
          </button>
        </form>
      </div>
    </div>
  )
}