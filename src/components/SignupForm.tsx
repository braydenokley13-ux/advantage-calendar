'use client'

import { useState } from 'react'
import { ROLES, CATEGORIES, type SignupFormData } from '@/lib/types'

interface SignupFormProps {
  slotId: string
  onSuccess: () => void
  onSlotTaken: () => void
}

const EMPTY: SignupFormData = {
  name: '',
  email: '',
  phone: '',
  role: '',
  preferred_category: '',
  availability_notes: '',
}

export default function SignupForm({ slotId, onSuccess, onSlotTaken }: SignupFormProps) {
  const [form, setForm] = useState<SignupFormData>(EMPTY)
  const [errors, setErrors] = useState<Partial<SignupFormData>>({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  function set(field: keyof SignupFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  function validate(): boolean {
    const next: Partial<SignupFormData> = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Valid email is required'
    if (Object.keys(next).length > 0) {
      setErrors(next)
      return false
    }
    return true
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setServerError(null)

    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, slot_id: slotId }),
      })

      if (res.status === 409) {
        onSlotTaken()
        return
      }

      const data = await res.json()
      if (!res.ok) {
        setServerError(data.error ?? 'Something went wrong. Please try again.')
        return
      }

      onSuccess()
    } catch {
      setServerError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Name */}
      <div>
        <label className="label" htmlFor="name">Full Name *</label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Jordan Smith"
          value={form.name}
          onChange={(e) => set('name', e.target.value)}
          className={`input-field ${errors.name ? 'input-field-error' : ''}`}
          disabled={submitting}
        />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="label" htmlFor="email">Email *</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="jordan@university.edu"
          value={form.email}
          onChange={(e) => set('email', e.target.value)}
          className={`input-field ${errors.email ? 'input-field-error' : ''}`}
          disabled={submitting}
        />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="label" htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(555) 000-0000"
          value={form.phone}
          onChange={(e) => set('phone', e.target.value)}
          className="input-field"
          disabled={submitting}
        />
      </div>

      {/* Role + Category side by side */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="role">Your Role</label>
          <select
            id="role"
            value={form.role}
            onChange={(e) => set('role', e.target.value)}
            className="input-field"
            disabled={submitting}
          >
            <option value="">Select role…</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="category">Preferred Beat</label>
          <select
            id="category"
            value={form.preferred_category}
            onChange={(e) => set('preferred_category', e.target.value)}
            className="input-field"
            disabled={submitting}
          >
            <option value="">Select beat…</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="label" htmlFor="notes">Anything Else</label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Any scheduling conflicts, questions, or beat ideas you want to mention before the call…"
          value={form.availability_notes}
          onChange={(e) => set('availability_notes', e.target.value)}
          className="input-field resize-none"
          disabled={submitting}
        />
      </div>

      {serverError && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl
          bg-advantage-black px-6 py-3.5 text-sm font-semibold text-white
          transition-all duration-200
          hover:bg-advantage-yellow hover:text-advantage-black
          disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Signing you up…
          </>
        ) : (
          'Confirm Sign-Up'
        )}
      </button>
    </form>
  )
}
