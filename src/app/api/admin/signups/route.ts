import { getAdminSignups } from '@/lib/googleSheets'

export async function GET(request: Request) {
  const password = request.headers.get('x-admin-password')
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const signups = await getAdminSignups()
    return Response.json(signups)
  } catch (err) {
    console.error('GET /api/admin/signups error:', err)
    return Response.json({ error: 'Failed to load signups' }, { status: 500 })
  }
}
