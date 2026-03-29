'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Slot } from '@/lib/types'

export function useSlots() {
  const [slots, setSlots] = useState<Slot[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchSlots = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/slots')
      if (!res.ok) throw new Error('Failed to load slots')
      const data: Slot[] = await res.json()
      setSlots(data)
    } catch {
      setError('Could not load time slots. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSlots()
  }, [fetchSlots])

  const availableCount = slots.filter((s) => !s.taken).length

  return { slots, loading, error, refetch: fetchSlots, availableCount }
}
