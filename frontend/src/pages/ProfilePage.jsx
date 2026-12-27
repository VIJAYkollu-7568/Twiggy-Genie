import { useState } from 'react'
import {
  CheckCircle2,
  Leaf,
  MapPin,
  Navigation,
  Pencil,
  Save,
  UserRound,
  Wallet,
} from 'lucide-react'
import FormField from '../components/common/FormField'
import { allergenOptions, dietOptions } from '../data/mockData'
import { getProfile, saveProfile } from '../services/mockUserService'

const budgetOptions = ['Under ₹300', '₹300–₹500', '₹500–₹800', 'Above ₹800']

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

function ProfileRow({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-neutral-100 py-3 last:border-none sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
        {label}
      </span>
      <span className="text-sm font-medium text-dark">{value}</span>
    </div>
  )
}

export default function ProfilePage() {
  const [profile, setProfile] = useState(getProfile)
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  const update = (key) => (event) =>
    setProfile((prev) => ({ ...prev, [key]: event.target.value }))

  const toggleAllergen = (allergen) =>
    setProfile((prev) => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter((item) => item !== allergen)
        : [...prev.allergens, allergen],
    }))

  const handleSave = () => {
    saveProfile(profile)
    setSaved(true)
    setEditing(false)
    window.setTimeout(() => setSaved(false), 3000)
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="container-page max-w-4xl">
        <header className="card animate-fade-up flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-xl font-bold text-white">
            {initials(profile.name) || 'TG'}
          </span>
          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-bold tracking-tight">{profile.name}</h1>
            <p className="mt-1 text-sm text-neutral-500">{profile.email}</p>
            <span className="badge-primary mt-2">Customer · Mock session</span>
          </div>
          <div className="sm:ml-auto flex gap-3">
            {editing ? (
              <button type="button" className="btn-secondary" onClick={handleSave}>
                <Save className="h-4 w-4" aria-hidden="true" />
                Save changes
              </button>
            ) : (
              <button
                type="button"
                className="btn-primary"
                onClick={() => setEditing(true)}
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                Edit profile
              </button>
            )}
          </div>
        </header>

        {saved && (
          <p
            role="status"
            className="mt-4 flex items-center gap-2 rounded-md bg-secondary/10 px-4 py-3 text-sm font-medium text-secondary-dark"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Profile saved — the Genie will use these preferences from now on.
          </p>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="card">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <UserRound className="h-4 w-4 text-primary" aria-hidden="true" />
              Personal details
            </h2>
            <div className="mt-4 space-y-4">
              <FormField
                label="Full name"
                icon={UserRound}
                value={profile.name}
                onChange={update('name')}
                disabled={!editing}
              />
              <FormField
                label="Email"
                icon={UserRound}
                type="email"
                value={profile.email}
                onChange={update('email')}
                disabled={!editing}
              />
            </div>
          </div>

          <div className="card">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              Address
            </h2>
            <div className="mt-4 space-y-4">
              <FormField
                label="City"
                icon={Navigation}
                value={profile.city}
                onChange={update('city')}
                disabled={!editing}
              />
              <FormField
                label="Delivery address"
                icon={MapPin}
                textarea
                value={profile.address}
                onChange={update('address')}
                disabled={!editing}
              />
            </div>
          </div>

          <div className="card">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <Leaf className="h-4 w-4 text-secondary" aria-hidden="true" />
              Dietary preference & allergens
            </h2>

            <div className="mt-4">
              <p className="text-sm font-medium">Dietary preference</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {dietOptions.map(({ value, label }) => (
                  <label
                    key={value}
                    className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors duration-200 ${
                      profile.diet === value
                        ? 'border-primary bg-primary/10 font-semibold text-primary-dark'
                        : 'border-neutral-200 bg-light text-neutral-600'
                    } ${editing ? 'cursor-pointer hover:border-primary/50' : 'opacity-80'}`}
                  >
                    <input
                      type="radio"
                      name="diet"
                      value={value}
                      checked={profile.diet === value}
                      onChange={update('diet')}
                      disabled={!editing}
                      className="h-3.5 w-3.5 accent-primary"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm font-medium">Allergens to avoid</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {allergenOptions.map((allergen) => {
                  const active = profile.allergens.includes(allergen)
                  return (
                    <button
                      key={allergen}
                      type="button"
                      disabled={!editing}
                      onClick={() => toggleAllergen(allergen)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                        active
                          ? 'border-secondary bg-secondary/10 text-secondary-dark'
                          : 'border-neutral-200 bg-light text-neutral-600'
                      } ${editing ? 'hover:border-secondary/60' : 'cursor-not-allowed opacity-80'}`}
                    >
                      {active && (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {allergen}
                    </button>
                  )
                })}
              </div>
              {profile.allergens.length === 0 && (
                <p className="mt-2 text-xs text-neutral-400">
                  No allergens selected.
                </p>
              )}
            </div>
          </div>

          <div className="card">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <Wallet className="h-4 w-4 text-primary" aria-hidden="true" />
              Budget & summary
            </h2>

            <div className="mt-4">
              <label htmlFor="budget" className="mb-1.5 block text-sm font-medium">
                Default food budget
              </label>
              <select
                id="budget"
                value={profile.budget}
                onChange={update('budget')}
                disabled={!editing}
                className="w-full appearance-none rounded-md border border-neutral-200 bg-light px-3 py-2.5 text-sm text-dark transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-80"
              >
                <option value="">Select a budget range</option>
                {budgetOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6">
              <ProfileRow label="City" value={profile.city} />
              <ProfileRow label="Diet" value={profile.diet} />
              <ProfileRow
                label="Allergens"
                value={profile.allergens.join(', ') || 'None'}
              />
              <ProfileRow label="Budget" value={profile.budget} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
