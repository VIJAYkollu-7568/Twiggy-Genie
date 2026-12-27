// Local mock persistence for the frontend phase.
// Replaced by real auth/profile API services in the backend phase.

import { mockUser } from '../data/mockData'

const PROFILE_KEY = 'tg.mock.profile'
const REMEMBER_KEY = 'tg.mock.rememberEmail'

export function getProfile() {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY)
    if (raw) return { ...mockUser, ...JSON.parse(raw) }
  } catch {
    // Corrupted storage falls back to defaults.
  }
  return { ...mockUser }
}

export function saveProfile(profile) {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  } catch {
    // Storage unavailable — mock mode keeps working in-memory.
  }
}

export function getRememberedEmail() {
  try {
    return window.localStorage.getItem(REMEMBER_KEY) ?? ''
  } catch {
    return ''
  }
}

export function setRememberedEmail(email) {
  try {
    if (email) {
      window.localStorage.setItem(REMEMBER_KEY, email)
    } else {
      window.localStorage.removeItem(REMEMBER_KEY)
    }
  } catch {
    // Ignore storage failures in mock mode.
  }
}
