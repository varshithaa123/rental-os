'use client'

import { useState } from 'react'
import { Check, Link2, AlertCircle } from 'lucide-react'

export function CopyInviteButton({ token }: { token: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  const handleCopy = async () => {
    const url = `${window.location.origin}/join/${token}`
    try {
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch {
      try {
        const input = document.createElement('textarea')
        input.value = url
        input.setAttribute('readonly', '')
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
        setStatus('copied')
      } catch {
        setStatus('error')
      }
    }
    setTimeout(() => setStatus('idle'), 2200)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
        status === 'copied'
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : status === 'error'
          ? 'border-red-200 bg-red-50 text-red-700'
          : 'border-zinc-200 bg-white text-zinc-700 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950'
      }`}
    >
      {status === 'copied' ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          <span>Invite link copied</span>
        </>
      ) : status === 'error' ? (
        <>
          <AlertCircle className="h-3.5 w-3.5 text-red-600" />
          <span>Could not copy link</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5 text-zinc-500" />
          <span>Copy Tenant Invite Link</span>
        </>
      )}
    </button>
  )
}
