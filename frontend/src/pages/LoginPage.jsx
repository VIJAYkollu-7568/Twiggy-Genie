import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { KeyRound, LogIn, Mail } from 'lucide-react'
import FormField from '../components/common/FormField'
import {
  getRememberedEmail,
  setRememberedEmail,
} from '../services/mockUserService'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate({ email, password }) {
  const errors = {}
  if (!email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email.trim()))
    errors.email = 'That does not look like a valid email.'
  if (!password) errors.password = 'Please enter your password.'
  else if (password.length < 8)
    errors.password = 'Passwords are at least 8 characters.'
  return errors
}

export default function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: getRememberedEmail(),
    password: '',
  })
  const [remember, setRemember] = useState(Boolean(getRememberedEmail()))
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const update = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setRememberedEmail(remember ? form.email.trim() : '')
    // Mock login: no network call, brief delay to feel deliberate.
    window.setTimeout(() => navigate('/dashboard'), 450)
  }

  return (
    <div className="w-full max-w-md">
      <div className="card animate-fade-up">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <LogIn className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-2xl font-bold tracking-tight">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Sign in to your Twiggy Genie account to order and track food with
          your AI assistant.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
          <FormField
            label="Email"
            icon={Mail}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={update('email')}
            error={errors.email}
          />

          <FormField
            label="Password"
            icon={KeyRound}
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={form.password}
            onChange={update('password')}
            error={errors.password}
          />

          <div className="flex items-center justify-between gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-neutral-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 rounded-sm border-neutral-300 accent-primary"
              />
              Remember me
            </label>
            <Link
              to="/login"
              title="Password reset arrives with the backend phase"
              className="text-sm font-medium text-primary-dark underline-offset-4 hover:text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="btn-primary w-full" disabled={submitting}>
            {submitting ? 'Signing you in…' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-600">
          New to Twiggy Genie?{' '}
          <Link
            to="/signup"
            className="font-semibold text-primary-dark hover:text-primary"
          >
            Create an account
          </Link>
        </p>
        <p className="mt-4 text-center text-xs text-neutral-400">
          Mock sign-in only — JWT authentication arrives with the backend
          phase.
        </p>
      </div>
    </div>
  )
}
