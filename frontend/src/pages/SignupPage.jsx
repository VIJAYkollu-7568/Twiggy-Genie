import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  KeyRound,
  Leaf,
  MapPin,
  Mail,
  Navigation,
  User,
  UserPlus,
  Wallet,
} from 'lucide-react'
import FormField from '../components/common/FormField'
import { allergenOptions, dietOptions } from '../data/mockData'
import { saveProfile } from '../services/mockUserService'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const budgetOptions = ['Under ₹300', '₹300–₹500', '₹500–₹800', 'Above ₹800']

function validate(form) {
  const errors = {}
  const name = form.name.trim()

  if (!name) errors.name = 'Please tell us your name.'
  else if (name.length < 2) errors.name = 'Name needs at least 2 characters.'

  if (!form.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(form.email.trim()))
    errors.email = 'That does not look like a valid email.'

  if (!form.password) errors.password = 'Please choose a password.'
  else if (form.password.length < 8)
    errors.password = 'Use at least 8 characters for a strong password.'
  else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
    errors.password = 'Mix letters and numbers to strengthen your password.'

  if (!form.confirm) errors.confirm = 'Please confirm your password.'
  else if (form.confirm !== form.password)
    errors.confirm = 'Passwords do not match yet.'

  if (!form.city.trim()) errors.city = 'Which city should we deliver in?'

  if (form.address.trim().length < 10)
    errors.address = 'Add a few more details — at least 10 characters.'

  if (!form.diet) errors.diet = 'Pick a dietary preference so we can tailor picks.'

  if (!form.budget) errors.budget = 'Select a default food budget.'

  return errors
}

export default function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    city: '',
    address: '',
    diet: '',
    allergens: [],
    budget: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const update = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const toggleAllergen = (allergen) =>
    setForm((prev) => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter((item) => item !== allergen)
        : [...prev.allergens, allergen],
    }))

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    saveProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      diet: form.diet,
      allergens: form.allergens,
      budget: form.budget,
    })
    window.setTimeout(() => navigate('/dashboard'), 450)
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="card animate-fade-up">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
          <UserPlus className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-2xl font-bold tracking-tight">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Set up a taste profile and let the Genie learn what you love.

        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              label="Full name"
              icon={User}
              name="name"
              autoComplete="name"
              placeholder="Vijay"
              value={form.name}
              onChange={update('name')}
              error={errors.name}
            />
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
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              label="Password"
              icon={KeyRound}
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={update('password')}
              error={errors.password}
            />
            <FormField
              label="Confirm password"
              icon={KeyRound}
              type="password"
              name="confirm"
              autoComplete="new-password"
              placeholder="Repeat your password"
              value={form.confirm}
              onChange={update('confirm')}
              error={errors.confirm}
            />
          </div>

          <FormField
            label="City"
            icon={Navigation}
            name="city"
            autoComplete="address-level2"
            placeholder="Vijayawada"
            value={form.city}
            onChange={update('city')}
            error={errors.city}
          />

          <FormField
            label="Delivery address"
            icon={MapPin}
            name="address"
            textarea
            autoComplete="street-address"
            placeholder="Flat / house no., street, landmark, area"
            value={form.address}
            onChange={update('address')}
            error={errors.address}
          />

          <fieldset>
            <legend className="mb-2 flex items-center gap-1.5 text-sm font-medium">
              <Leaf className="h-4 w-4 text-secondary" aria-hidden="true" />
              Dietary preference
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {dietOptions.map(({ value, label }) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors duration-200 ${
                    form.diet === value
                      ? 'border-primary bg-primary/10 font-semibold text-primary-dark'
                      : 'border-neutral-200 bg-light text-neutral-600 hover:border-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="diet"
                    value={value}
                    checked={form.diet === value}
                    onChange={update('diet')}
                    className="h-3.5 w-3.5 accent-primary"
                  />
                  {label}
                </label>
              ))}
            </div>
            {errors.diet && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.diet}
              </p>
            )}
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-medium">
              Allergens to avoid
              <span className="ml-1 text-xs font-normal text-neutral-400">
                (optional — the Genie will filter these out)
              </span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {allergenOptions.map((allergen) => {
                const active = form.allergens.includes(allergen)
                return (
                  <button
                    key={allergen}
                    type="button"
                    onClick={() => toggleAllergen(allergen)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                      active
                        ? 'border-secondary bg-secondary/10 text-secondary-dark'
                        : 'border-neutral-200 bg-light text-neutral-600 hover:border-secondary/60'
                    }`}
                  >
                    {active && (
                      <CheckCircle2
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    )}
                    {allergen}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="budget" className="mb-1.5 block text-sm font-medium">
              Default food budget
            </label>
            <div className="relative">
              <Wallet
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />
              <select
                id="budget"
                name="budget"
                value={form.budget}
                onChange={update('budget')}
                className={`w-full appearance-none rounded-md border py-2.5 pl-9 pr-3 text-sm text-dark transition-colors duration-200 focus:outline-none focus:ring-2 ${
                  errors.budget
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-neutral-200 bg-light focus:border-primary focus:ring-primary/30'
                }`}
              >
                <option value="">Select a budget range</option>
                {budgetOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            {errors.budget && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.budget}
              </p>
            )}
          </div>

          <button type="submit" className="btn-secondary w-full" disabled={submitting}>
            {submitting ? 'Creating your profile…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-primary-dark hover:text-primary"
          >
            Sign in
          </Link>
        </p>
        <p className="mt-4 text-center text-xs text-neutral-400">
          Mock registration only — bcrypt + JWT arrive with the backend phase.
        </p>
      </div>
    </div>
  )
}
