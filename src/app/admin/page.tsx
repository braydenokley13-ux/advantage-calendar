'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AdminTable from '@/components/AdminTable'
import type { AdminSignupRow } from '@/lib/types'

export const metadata = undefined // client component — use Head for noindex

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [signups, setSignups] = useState<AdminSignupRow[]>([])
  const [totalSlots, setTotalSlots] = useState(0)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const [signupsRes, slotsRes] = await Promise.all([
        fetch('/api/admin/signups', { headers: { 'x-admin-password': input } }),
        fetch('/api/slots'),
      ])

      if (signupsRes.status === 401) {
        setError('Incorrect password. Try again.')
        setLoading(false)
        return
      }
      if (!signupsRes.ok) throw new Error()

      const data: AdminSignupRow[] = await signupsRes.json()
      const slots = await slotsRes.json()

      setSignups(data)
      setTotalSlots(Array.isArray(slots) ? slots.length : 0)
      setPassword(input)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleRefresh() {
    setLoading(true)
    try {
      const [signupsRes, slotsRes] = await Promise.all([
        fetch('/api/admin/signups', { headers: { 'x-admin-password': password } }),
        fetch('/api/slots'),
      ])
      if (!signupsRes.ok) throw new Error()
      const data: AdminSignupRow[] = await signupsRes.json()
      const slots = await slotsRes.json()
      setSignups(data)
      setTotalSlots(Array.isArray(slots) ? slots.length : 0)
    } catch {
      /* silent */
    } finally {
      setLoading(false)
    }
  }

  const fillRate = totalSlots > 0 ? Math.round((signups.length / totalSlots) * 100) : 0

  // Not yet authenticated
  if (!password) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-advantage-gray px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl"
        >
          <div className="mb-6">
            <h1 className="font-serif text-3xl text-advantage-black">Admin</h1>
            <div className="mt-2 h-0.5 w-8 bg-advantage-yellow" />
            <p className="mt-2 text-sm text-stone-400">Enter the admin password to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="label" htmlFor="pw">Password</label>
              <input
                id="pw"
                type="password"
                autoFocus
                value={input}
                onChange={(e) => { setInput(e.target.value); setError('') }}
                className={`input-field ${error ? 'input-field-error' : ''}`}
                placeholder="••••••••"
              />
              {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading || !input}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-advantage-black px-6 py-3 text-sm font-semibold text-white
                transition-all hover:bg-advantage-yellow hover:text-advantage-black disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Verifying…
                </>
              ) : (
                'Enter Dashboard'
              )}
            </button>
          </form>
        </motion.div>
      </div>
    )
  }

  // Authenticated dashboard
  return (
    <div className="min-h-screen bg-advantage-gray">
      <div className="mx-auto max-w-6xl px-6 py-10">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl text-advantage-black">Signups</h1>
            <div className="mt-1.5 h-0.5 w-8 bg-advantage-yellow" />
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-600
                hover:border-stone-300 hover:text-stone-800 transition-all disabled:opacity-50"
            >
              <svg className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
            <button
              onClick={() => setPassword('')}
              className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-400 hover:text-stone-600 transition-colors"
            >
              Lock
            </button>
          </div>
        </div>

        {/* Stats */}
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 grid grid-cols-3 gap-4"
          >
            {[
              { label: 'Total Signups', value: signups.length },
              { label: 'Slots Remaining', value: totalSlots - signups.length },
              { label: 'Fill Rate', value: `${fillRate}%` },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <div className="mb-3 h-0.5 w-6 bg-advantage-yellow" />
                <p className="font-serif text-3xl text-advantage-black">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-stone-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Progress bar */}
        {totalSlots > 0 && (
          <div className="mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-stone-400">
              <span>Slots filled</span>
              <span>{signups.length} / {totalSlots}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
              <motion.div
                className="h-full rounded-full bg-advantage-yellow"
                initial={{ width: 0 }}
                animate={{ width: `${fillRate}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
          </div>
        )}

        {/* Table */}
        <AdminTable signups={signups} />
      </div>
    </div>
  )
}
