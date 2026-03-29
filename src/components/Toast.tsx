'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface ToastProps {
  message: string | null
  onDismiss: () => void
}

export default function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) return
    const id = setTimeout(onDismiss, 4000)
    return () => clearTimeout(id)
  }, [message, onDismiss])

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 60, scale: 0.95 }}
          transition={{ type: 'spring', damping: 24, stiffness: 280 }}
          className="fixed right-4 top-4 z-[60] flex items-start gap-3 rounded-2xl border-l-4 border-advantage-yellow
            bg-advantage-black px-5 py-4 text-white shadow-xl max-w-xs sm:max-w-sm"
        >
          {/* Checkmark */}
          <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-advantage-yellow text-advantage-black">
            <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>

          <div className="flex-1">
            <p className="text-sm font-semibold leading-snug">{message}</p>
            <p className="mt-0.5 text-xs text-stone-400">
              We&apos;ll see you then — keep an eye out for a calendar invite.
            </p>
          </div>

          <button
            onClick={onDismiss}
            className="ml-1 flex-shrink-0 text-stone-400 hover:text-white transition-colors"
            aria-label="Dismiss"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
