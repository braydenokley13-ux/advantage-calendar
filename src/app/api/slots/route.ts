import { getSlots } from '@/lib/googleSheets'

export async function GET() {
  try {
    const slots = await getSlots()
    return Response.json(slots)
  } catch (err) {
    console.error('GET /api/slots error:', err)
    return Response.json({ error: 'Failed to load slots' }, { status: 500 })
  }
}
