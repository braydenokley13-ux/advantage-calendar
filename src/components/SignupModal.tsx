'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SignupForm from './SignupForm'
import type { Slot } from '@/lib/types'

interface SignupModalProps {
  slot: Slot
  onClose: () => void
  onSuccess: () => void
}

export default function SignupModal({ slot, onClose, onSuccess }: SignupModalProps) {
  const [slotTakenError, setSlotTakenError] = useState(false)

  function handleSlotTaken() {
    setSlotTakenError(true)
    setTimeout(onClose, 2200)
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Panel */}
      <motion.div
        className="relative z-10 w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:mx-4 sm:rounded-3xl"
        style={{ maxHeight: '92dvh' }}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
      >
        {/* Drag handle (mobile) */}
        <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-stone-200 sm:hidden" />

        <div className="p-6 sm:p-8">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
            aria-label="Close"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Slot header */}
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-advantage-yellow-dark">
              Your Selected Slot
            </p>
            <h2 className="mt-1 font-serif text-2xl text-advantage-black sm:text-3xl">
              {slot.datetime}
            </h2>
            <div className="mt-2 h-0.5 w-12 bg-advantage-yellow" />
          </div>

          <AnimatePresence mode="wait">
            {slotTakenError ? (
              <motion.div
                key="taken"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-orange-100 bg-orange-50 p-6 text-center"
              >
                <p className="text-2xl">😬</p>
                <p className="mt-2 font-semibold text-orange-700">Just missed it!</p>
                <p className="mt-1 text-sm text-orange-600">
                  That slot was just taken. Going back so you can pick another.
                </p>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <SignupForm
                  slotId={slot.id}
                  onSuccess={onSuccess}
                  onSlotTaken={handleSlotTaken}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}
