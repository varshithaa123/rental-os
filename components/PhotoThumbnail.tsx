'use client'

import { useEffect, useState } from 'react'
import { Maximize2, X } from 'lucide-react'

export function PhotoThumbnail({
  src,
  alt,
  className = 'w-40 h-24',
}: {
  src: string
  alt: string
  className?: string
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/20 ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-zinc-950/0 transition-colors duration-200 group-hover:bg-zinc-950/25 flex items-center justify-center">
          <span className="opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100 rounded-full bg-white/95 p-1.5 text-zinc-900 shadow-sm">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close preview"
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition inline-flex items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/10"
          />
        </div>
      )}
    </>
  )
}
