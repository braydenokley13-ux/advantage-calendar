export interface Slot {
  id: string
  datetime: string
  taken: boolean
  writer_name: string
}

export interface SignupFormData {
  name: string
  email: string
  phone: string
  role: string
  preferred_category: string
  availability_notes: string
}

export interface Signup extends SignupFormData {
  timestamp: string
  slot_id: string
}

export interface AdminSignupRow extends Signup {
  slot_datetime: string
}

export const ROLES = [
  'Staff Writer',
  'Senior Writer',
  'Section Editor',
  'Contributor',
  'Other',
] as const

export const CATEGORIES = [
  'Sports',
  'News',
  'Opinion',
  'Arts & Culture',
  'Features',
  'Science & Tech',
  'Lifestyle',
  'Other / No Preference',
] as const
