'use client'

import { useRef, useState } from 'react'
import { ImagePlus, X, FileImage } from 'lucide-react'

export function FileDropzone({
  name = 'photo',
  accept = 'image/*',
  label = 'Attach a photo',
  hint = 'PNG, JPG or WEBP up to 5 MB',
  compact = false,
}: {
  name?: string
  accept?: string
  label?: string
  hint?: string
  compact?: boolean
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [fileInfo, setFileInfo] = useState<{ name: string; size: string } | null>(null)

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  const applyFile = (file: File | null) => {
    if (!file) {
      setPreview(null)
      setFileInfo(null)
      return
    }
    setFileInfo({ name: file.name, size: formatSize(file.size) })
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = () => setPreview(typeof reader.result === 'string' ? reader.result : null)
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    applyFile(e.target.files?.[0] ?? null)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (!file || !inputRef.current) return
    const dt = new DataTransfer()
    dt.items.add(file)
    inputRef.current.files = dt.files
    applyFile(file)
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (inputRef.current) inputRef.current.value = ''
    applyFile(null)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          inputRef.current?.click()
        }
      }}
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`group relative flex items-center gap-3 rounded-xl border border-dashed transition-all duration-150 ${
        compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5'
      } ${
        dragging
          ? 'border-zinc-950 bg-zinc-100/80'
          : fileInfo
          ? 'border-zinc-300 bg-white'
          : 'border-zinc-300/90 bg-white/70 hover:border-zinc-400 hover:bg-white'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept={accept}
        onChange={handleChange}
        className="sr-only"
      />

      {preview ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={preview}
          alt="Selected upload preview"
          className={`${compact ? 'h-9 w-9' : 'h-11 w-11'} rounded-lg object-cover border border-zinc-200 shrink-0`}
        />
      ) : (
        <div
          className={`${
            compact ? 'h-9 w-9' : 'h-10 w-10'
          } rounded-lg bg-zinc-100 text-zinc-500 flex items-center justify-center shrink-0 transition group-hover:bg-zinc-900 group-hover:text-white`}
        >
          {fileInfo ? <FileImage className="h-4 w-4" /> : <ImagePlus className="h-4 w-4" />}
        </div>
      )}

      <div className="min-w-0 flex-1">
        {fileInfo ? (
          <>
            <p className="text-xs font-medium text-zinc-900 truncate">{fileInfo.name}</p>
            <p className="text-[11px] text-zinc-500 tabular-nums">{fileInfo.size} · Click to replace</p>
          </>
        ) : (
          <>
            <p className="text-xs font-medium text-zinc-800">
              {label} <span className="font-normal text-zinc-500">or drag &amp; drop</span>
            </p>
            <p className="text-[11px] text-zinc-400">{hint}</p>
          </>
        )}
      </div>

      {fileInfo && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Remove photo"
          className="h-7 w-7 rounded-lg inline-flex items-center justify-center text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 transition shrink-0"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  )
}
