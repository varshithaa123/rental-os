'use client'

import { useState } from 'react'
import { Plus, X, Building2 } from 'lucide-react'
import { SubmitButton } from '@/components/SubmitButton'

export function AddUnitDrawer({
  action,
  defaultOpen = false,
}: {
  action: (formData: FormData) => Promise<void>
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="w-full">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-150 ${
            open
              ? 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              : 'bg-zinc-950 text-white shadow-[0_1px_2px_rgba(0,0,0,0.14)] hover:bg-zinc-800 active:scale-[0.99]'
          }`}
        >
          {open ? (
            <>
              <X className="h-4 w-4" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              <span>Add Unit</span>
            </>
          )}
        </button>
      </div>

      {open && (
        <div className="surface-card mt-4 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-xl bg-zinc-100 text-zinc-900 flex items-center justify-center shrink-0">
                <Building2 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-zinc-950">Add a New Unit</h2>
                <p className="text-xs text-zinc-500">
                  A unique tenant invite link will be generated automatically.
                </p>
              </div>
            </div>
          </div>

          <form
            action={async (formData) => {
              await action(formData)
              setOpen(false)
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-5 space-y-1.5">
              <label htmlFor="unit-label" className="text-[11px] font-medium text-zinc-600">
                Unit Label
              </label>
              <input
                id="unit-label"
                name="label"
                placeholder="e.g. Flat 2B, Indiranagar"
                required
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
              />
            </div>

            <div className="sm:col-span-3 space-y-1.5">
              <label htmlFor="unit-rent" className="text-[11px] font-medium text-zinc-600">
                Monthly Rent (₹)
              </label>
              <input
                id="unit-rent"
                name="rent"
                type="number"
                min="1"
                step="any"
                placeholder="25000"
                required
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="unit-deposit" className="text-[11px] font-medium text-zinc-600">
                Deposit (₹)
              </label>
              <input
                id="unit-deposit"
                name="deposit"
                type="number"
                min="0"
                step="any"
                placeholder="100000"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-950/10 transition"
              />
            </div>

            <div className="sm:col-span-2">
              <SubmitButton pendingText="Adding..." className="w-full">
                Create Unit
              </SubmitButton>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
