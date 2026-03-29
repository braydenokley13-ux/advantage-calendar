import 'server-only'
import { google } from 'googleapis'
import type { Slot, Signup, AdminSignupRow, SignupFormData } from './types'

const SHEETS = { SLOTS: 'Slots', SIGNUPS: 'Signups' } as const

function getSheetsClient() {
  const keyJson = process.env.GOOGLE_SERVICE_ACCOUNT_KEY
  if (!keyJson) throw new Error('GOOGLE_SERVICE_ACCOUNT_KEY is not set')

  const credentials = JSON.parse(keyJson)
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })
  return google.sheets({ version: 'v4', auth })
}

const spreadsheetId = () => {
  const id = process.env.GOOGLE_SPREADSHEET_ID
  if (!id) throw new Error('GOOGLE_SPREADSHEET_ID is not set')
  return id
}

export async function getSlots(): Promise<Slot[]> {
  const sheets = getSheetsClient()
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: spreadsheetId(),
    range: `${SHEETS.SLOTS}!A2:D`,
  })
  const rows = res.data.values ?? []
  return rows.map((row) => ({
    id: row[0] ?? '',
    datetime: row[1] ?? '',
    taken: (row[2] ?? '').toString().toUpperCase() === 'TRUE',
    writer_name: row[3] ?? '',
  }))
}

export async function appendSignup(data: SignupFormData & { slot_id: string }): Promise<void> {
  const sheets = getSheetsClient()
  const timestamp = new Date().toISOString()
  await sheets.spreadsheets.values.append({
    spreadsheetId: spreadsheetId(),
    range: `${SHEETS.SIGNUPS}!A:H`,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[
        timestamp,
        data.name,
        data.email,
        data.phone,
        data.role,
        data.preferred_category,
        data.availability_notes,
        data.slot_id,
      ]],
    },
  })
}

export async function markSlotTaken(slotId: string, writerName: string): Promise<void> {
  const sheets = getSheetsClient()
  // Fetch the slots column to find the row number of this slot id
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: spreadsheetId(),
    range: `${SHEETS.SLOTS}!A:A`,
  })
  const ids = res.data.values ?? []
  // Row 1 is the header, data starts at row 2, so arrayIndex 0 = row 2
  const rowIndex = ids.findIndex((row) => row[0] === slotId)
  if (rowIndex === -1) throw new Error(`Slot ${slotId} not found`)
  const sheetRow = rowIndex + 1 // 1-based; rowIndex 0 = header row 1, so slot rows start at rowIndex 1

  await sheets.spreadsheets.values.update({
    spreadsheetId: spreadsheetId(),
    range: `${SHEETS.SLOTS}!C${sheetRow}:D${sheetRow}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [['TRUE', writerName]],
    },
  })
}

export async function getSignupBySlot(slotId: string): Promise<Signup | null> {
  const sheets = getSheetsClient()
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: spreadsheetId(),
    range: `${SHEETS.SIGNUPS}!A2:H`,
  })
  const rows = res.data.values ?? []
  const row = rows.find((r) => (r[7] ?? '') === slotId)
  if (!row) return null
  return {
    timestamp: row[0] ?? '',
    name: row[1] ?? '',
    email: row[2] ?? '',
    phone: row[3] ?? '',
    role: row[4] ?? '',
    preferred_category: row[5] ?? '',
    availability_notes: row[6] ?? '',
    slot_id: row[7] ?? '',
  }
}

export async function getAdminSignups(): Promise<AdminSignupRow[]> {
  const sheets = getSheetsClient()
  const [slotsRes, signupsRes] = await Promise.all([
    sheets.spreadsheets.values.get({
      spreadsheetId: spreadsheetId(),
      range: `${SHEETS.SLOTS}!A2:D`,
    }),
    sheets.spreadsheets.values.get({
      spreadsheetId: spreadsheetId(),
      range: `${SHEETS.SIGNUPS}!A2:H`,
    }),
  ])

  const slotRows = slotsRes.data.values ?? []
  const signupRows = signupsRes.data.values ?? []

  const slotMap = new Map<string, string>()
  for (const row of slotRows) {
    slotMap.set(row[0] ?? '', row[1] ?? '')
  }

  return signupRows.map((row) => ({
    timestamp: row[0] ?? '',
    name: row[1] ?? '',
    email: row[2] ?? '',
    phone: row[3] ?? '',
    role: row[4] ?? '',
    preferred_category: row[5] ?? '',
    availability_notes: row[6] ?? '',
    slot_id: row[7] ?? '',
    slot_datetime: slotMap.get(row[7] ?? '') ?? 'Unknown slot',
  }))
}
