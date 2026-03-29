import { getSlots, appendSignup, markSlotTaken } from '@/lib/googleSheets'
import { ROLES, CATEGORIES } from '@/lib/types'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { name, email, phone, role, preferred_category, availability_notes, slot_id } = body as Record<string, string>

  // Server-side validation
  if (!name?.trim()) return Response.json({ error: 'Name is required' }, { status: 400 })
  if (!email?.trim() || !EMAIL_RE.test(email)) return Response.json({ error: 'Valid email is required' }, { status: 400 })
  if (!slot_id?.trim()) return Response.json({ error: 'A slot must be selected' }, { status: 400 })
  if (role && !(ROLES as readonly string[]).includes(role)) return Response.json({ error: 'Invalid role' }, { status: 400 })
  if (preferred_category && !(CATEGORIES as readonly string[]).includes(preferred_category)) return Response.json({ error: 'Invalid category' }, { status: 400 })

  // Sanitize phone: keep only digits, spaces, dashes, parens, plus
  const cleanPhone = (phone ?? '').replace(/[^0-9\s\-().+]/g, '').trim()

  try {
    // Re-check slot availability immediately before writing (race condition mitigation)
    const slots = await getSlots()
    const slot = slots.find((s) => s.id === slot_id)
    if (!slot) return Response.json({ error: 'Slot not found' }, { status: 404 })
    if (slot.taken) return Response.json({ error: 'This slot was just taken. Please choose another.' }, { status: 409 })

    await appendSignup({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: cleanPhone,
      role: role ?? '',
      preferred_category: preferred_category ?? '',
      availability_notes: (availability_notes ?? '').trim(),
      slot_id,
    })

    await markSlotTaken(slot_id, name.trim())

    return Response.json({ success: true })
  } catch (err) {
    console.error('POST /api/signup error:', err)
    return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
