'use client'

import type { AdminSignupRow } from '@/lib/types'

interface AdminTableProps {
  signups: AdminSignupRow[]
}

function formatTs(iso: string) {
  try {
    return new Date(iso).toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
    })
  } catch {
    return iso
  }
}

export default function AdminTable({ signups }: AdminTableProps) {
  if (signups.length === 0) {
    return (
      <div className="rounded-2xl border border-stone-100 bg-stone-50 py-16 text-center">
        <p className="font-serif text-xl text-stone-400">No signups yet</p>
        <p className="mt-1 text-sm text-stone-400">Writers will appear here once they book a slot.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200">
      <table className="w-full min-w-[800px] text-sm">
        <thead>
          <tr className="border-b border-stone-200 bg-stone-50 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Slot</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Beat</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Notes</th>
            <th className="px-4 py-3">Signed Up</th>
          </tr>
        </thead>
        <tbody>
          {signups.map((s, i) => (
            <tr
              key={`${s.slot_id}-${i}`}
              className={`border-b border-stone-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-stone-50/50'}`}
            >
              <td className="px-4 py-3 font-medium text-advantage-black">{s.name}</td>
              <td className="px-4 py-3 text-stone-600">{s.slot_datetime}</td>
              <td className="px-4 py-3">
                {s.role ? (
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
                    {s.role}
                  </span>
                ) : (
                  <span className="text-stone-300">—</span>
                )}
              </td>
              <td className="px-4 py-3">
                {s.preferred_category ? (
                  <span className="rounded-full bg-advantage-yellow/15 px-2.5 py-0.5 text-xs font-semibold text-advantage-yellow-dark">
                    {s.preferred_category}
                  </span>
                ) : (
                  <span className="text-stone-300">—</span>
                )}
              </td>
              <td className="px-4 py-3 text-stone-500">
                <a href={`mailto:${s.email}`} className="hover:text-advantage-yellow-dark hover:underline">
                  {s.email}
                </a>
              </td>
              <td className="px-4 py-3 text-stone-500">{s.phone || <span className="text-stone-300">—</span>}</td>
              <td className="max-w-[180px] px-4 py-3 text-stone-500">
                <p className="truncate">{s.availability_notes || <span className="text-stone-300">—</span>}</p>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-xs text-stone-400">{formatTs(s.timestamp)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
