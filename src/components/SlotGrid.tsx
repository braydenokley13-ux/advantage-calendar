'use client'

import { motion } from 'framer-motion'
import SlotCard from './SlotCard'
import type { Slot } from '@/lib/types'

interface SlotGridProps {
  slots: Slot[]
  loading: boolean
  onSelect: (slot: Slot) => void
}

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
}

function SkeletonCard() {
  return (
    <div className="h-36 rounded-2xl border border-stone-100 bg-stone-100 animate-pulse" />
  )
}

export default function SlotGrid({ slots, loading, onSelect }: SlotGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (slots.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-3 text-4xl">📭</div>
        <p className="font-serif text-xl text-stone-400">No slots available yet</p>
        <p className="mt-1 text-sm text-stone-400">Check back soon — slots will appear here.</p>
      </div>
    )
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {slots.map((slot) => (
        <motion.div key={slot.id} variants={item}>
          <SlotCard slot={slot} onSelect={onSelect} />
        </motion.div>
      ))}
    </motion.div>
  )
}
