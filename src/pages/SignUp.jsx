import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Boxes } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function passwordStrength(pw) {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score // 0-4
}

const strengthLabels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong']
const strengthColors = ['bg-red-400', 'bg-red-400', 'bg-amber-400', 'bg-teal', 'bg-teal-dark']

export default function SignUp() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: '', email: '', username: '', password: '', confirmPassword: '',
    role: 'Staff', businessName: '',
  })
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')

  const strength = passwordStrength(form.password)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!form.fullName || !form.email || !form.username || !form.password) {
      setError('Please fill in all required fields.')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!agreed) {
      setError('Please accept the Terms of Service to continue.')
      return
    }

    const result = signUp(form)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-grey flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center mb-4">
            <Boxes className="text-teal" size={26} />
          </div>
          <h1 className="text-2xl font-bold text-navy">Create Account</h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Field label="Full Name" value={form.fullName} onChange={(v) => update('fullName', v)} />
          <Field label="Email" type="email" value={form.email} onChange={(v) => update('email', v)} />
          <Field label="Username" value={form.username} onChange={(v) => update('username', v)} />

          <div>
            <label className="text-xs font-semibold text-navy/60 mb-1 block">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-grey-dark bg-white focus:outline-none focus:ring-2 focus:ring-teal text-sm"
              placeholder="Min. 8 characters"
            />
            {form.password && (
              <div className="mt-1.5">
                <div className="flex gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full ${i < strength ? strengthColors[strength] : 'bg-grey-dark'}`} />
                  ))}
                </div>
                <p className="text-[11px] text-navy/50 mt-1">{strengthLabels[strength]}</p>
              </div>
            )}
          </div>

          <Field label="Confirm Password" type="password" value={form.confirmPassword} onChange={(v) => update('confirmPassword', v)} />

          <div>
            <label className="text-xs font-semibold text-navy/60 mb-1 block">Role</label>
            <div className="grid grid-cols-3 gap-2">
              {['Admin', 'Manager', 'Staff'].map((role) => (
                <button
                  type="button"
                  key={role}
                  onClick={() => update('role', role)}
                  className={`py-2 rounded-lg text-xs font-semibold border transition ${
                    form.role === role ? 'bg-teal text-white border-teal' : 'bg-white border-grey-dark text-navy/60'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <Field label="Business Name (optional)" value={form.businessName} onChange={(v) => update('businessName', v)} />

          <label className="flex items-start gap-2 text-xs text-navy/60 mt-1">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5" />
            <span>
              I agree to the{' '}
              <span className="text-teal font-semibold underline cursor-pointer">Terms of Service</span>
            </span>
          </label>

          {error && <p className="text-xs text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

          <button
            type="submit"
            className="tap-target w-full py-3.5 rounded-xl bg-teal text-white font-semibold hover:bg-teal-dark transition mt-2"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-navy/60 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-teal font-semibold">Log In</Link>
        </p>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="text-xs font-semibold text-navy/60 mb-1 block">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-grey-dark bg-white focus:outline-none focus:ring-2 focus:ring-teal text-sm"
      />
    </div>
  )
}
