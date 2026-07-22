import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, Boxes } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!identifier || !password) {
      setError('Please fill in both fields.')
      return
    }
    const result = login(identifier, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-grey flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center mb-4">
            <Boxes className="text-teal" size={26} />
          </div>
          <h1 className="text-2xl font-bold text-navy">Welcome Back</h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-navy/60 mb-1 block">Email or Username</label>
            <input
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-grey-dark bg-white focus:outline-none focus:ring-2 focus:ring-teal text-sm"
              placeholder="you@business.com"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-navy/60 mb-1 block">Password</label>
            <div className="relative">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? 'text' : 'password'}
                className="w-full px-4 py-3 rounded-xl border border-grey-dark bg-white focus:outline-none focus:ring-2 focus:ring-teal text-sm pr-11"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/40 tap-target"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="button" disabled className="text-xs text-navy/30 text-left cursor-not-allowed">
            Forgot Password? (coming soon)
          </button>

          {error && <p className="text-xs text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

          <button
            type="submit"
            className="tap-target w-full py-3.5 rounded-xl bg-teal text-white font-semibold hover:bg-teal-dark transition mt-2"
          >
            Log In
          </button>
        </form>

        <p className="text-center text-sm text-navy/60 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-teal font-semibold">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}
