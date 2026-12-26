'use client'

import { useFormStatus } from 'react-dom'
import { Loader2 } from 'lucide-react'

export function SubmitButton({
  children,
  pendingText = 'Working...',
  className = '',
}: {
  children: React.ReactNode
  pendingText?: string
  className?: string
}) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-all duration-150 hover:bg-zinc-800 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/20 disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
      <span className="inline-flex items-center gap-1.5">{pending ? pendingText : children}</span>
    </button>
  )
}
