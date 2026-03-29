'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/Header'
import SlotGrid from '@/components/SlotGrid'
import SignupModal from '@/components/SignupModal'
import Toast from '@/components/Toast'
import { useSlots } from '@/hooks/useSlots'
import type { Slot } from '@/lib/types'

export default function HomePage() {
  const { slots, loading, error, refetch, availableCount } = useSlots()
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  function handleSuccess() {
    setSelectedSlot(null)
    refetch()
    setToast("You're booked! See you then.")
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      {/* Hero */}
      <section className="stripe-bg border-b border-stone-100">
        <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <h2 className="font-serif text-4xl text-advantage-black text-balance sm:text-5xl">
              Book Your 1-on-1
            </h2>
            <p className="mt-3 max-w-xl text-base text-stone-500 leading-relaxed">
              Pick a time slot below. Come ready to share your beat ideas — we'll lock in your
              category and map out your writing schedule for the rest of the semester.
            </p>

            {/* Slots remaining badge */}
            <AnimatePresence mode="wait">
              {!loading && (
                <motion.div
                  key={availableCount}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-advantage-yellow/30 bg-advantage-yellow/10 px-4 py-1.5"
                >
                  {availableCount > 0 ? (
                    <>
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-advantage-yellow opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-advantage-yellow" />
                      </span>
                      <span className="text-sm font-semibold text-advantage-yellow-dark">
                        {availableCount} slot{availableCount !== 1 ? 's' : ''} remaining
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="h-2 w-2 rounded-full bg-stone-400" />
                      <span className="text-sm font-semibold text-stone-500">All slots taken</span>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Slot grid */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        {error ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center text-sm text-red-600">
            {error}
          </div>
        ) : (
          <SlotGrid slots={slots} loading={loading} onSelect={setSelectedSlot} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-100 py-6 text-center text-xs text-stone-400">
        The Advantage &mdash; Spring 2026
      </footer>

      {/* Modal */}
      <AnimatePresence>
        {selectedSlot && (
          <SignupModal
            slot={selectedSlot}
            onClose={() => setSelectedSlot(null)}
            onSuccess={handleSuccess}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <Toast message={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
