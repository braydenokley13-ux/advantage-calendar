'use client'

import { motion } from 'framer-motion'
import type { Slot } from '@/lib/types'

interface SlotCardProps {
  slot: Slot
  onSelect: (slot: Slot) => void
}

function parseSlotParts(datetime: string) {
  // Expected format: "Tuesday, April 8 at 3:00 PM"
  // Try to split into day, date, time
  const atIndex = datetime.toLowerCase().indexOf(' at ')
  if (atIndex === -1) return { dayDate: datetime, time: null }

  const dayDate = datetime.slice(0, atIndex)
  const time = datetime.slice(atIndex + 4)

  // Split "Tuesday, April 8" → weekday + monthDay
  const commaIndex = dayDate.indexOf(',')
  if (commaIndex === -1) return { weekday: null, monthDay: dayDate, time }

  const weekday = dayDate.slice(0, commaIndex).toUpperCase()
  const monthDay = dayDate.slice(commaIndex + 2)

  return { weekday, monthDay, time }
}

export default function SlotCard({ slot, onSelect }: SlotCardProps) {
  const { weekday, monthDay, time } = parseSlotParts(slot.datetime)

  if (slot.taken) {
    return (
      <div className="relative flex h-36 flex-col justify-between rounded-2xl border border-stone-100 bg-stone-50 p-5 opacity-55 cursor-not-allowed select-none">
        <div>
          {weekday && (
            <p className="text-xs font-semibold tracking-widest text-stone-400">{weekday}</p>
          )}
          <p className="mt-1 font-serif text-xl text-stone-400">
            {monthDay ?? slot.datetime}
          </p>
        </div>
        <div className="flex items-center justify-between">
          {time && (
            <span className="rounded-full bg-stone-200 px-3 py-1 text-xs font-semibold text-stone-400">
              {time}
            </span>
          )}
          <span className="rounded-full bg-stone-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-stone-400">
            Taken
          </span>
        </div>
        {slot.writer_name && (
          <p className="absolute bottom-3 right-4 text-xs italic text-stone-400">
            — {slot.writer_name}
          </p>
        )}
      </div>
    )
  }

  return (
    <motion.button
      onClick={() => onSelect(slot)}
      className="relative flex h-36 w-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-sm
        border-l-4 border-l-advantage-yellow focus:outline-none focus:ring-2 focus:ring-advantage-yellow focus:ring-offset-2"
      whileHover={{ y: -4, boxShadow: '0 10px 30px -8px rgba(0,0,0,0.12)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
    >
      <div>
        {weekday && (
          <p className="text-xs font-semibold tracking-widest text-stone-400">{weekday}</p>
        )}
        <p className="mt-1 font-serif text-xl text-advantage-black">
          {monthDay ?? slot.datetime}
        </p>
      </div>
      <div className="flex items-center justify-between">
        {time && (
          <span className="rounded-full bg-advantage-yellow/15 px-3 py-1 text-xs font-semibold text-advantage-yellow-dark">
            {time}
          </span>
        )}
        <span className="text-xs font-medium text-stone-400">Tap to select &rarr;</span>
      </div>
    </motion.button>
  )
}
