export function safeNextPath(next: string | null | undefined, fallback = '/'): string {
  if (!next) return fallback
  const trimmed = next.trim()
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/\\')) {
    return fallback
  }
  return trimmed
}

export function roleHomePath(role: string | null | undefined): string {
  if (role === 'landlord') return '/landlord'
  if (role === 'tenant') return '/tenant'
  return '/'
}

export function getTodayISO(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Adds months to a YYYY-MM-DD date string without end-of-month rollover
 * (e.g., 2026-01-31 + 1 month => 2026-02-28).
 */
export function addMonthsToDate(dateStr: string, months: number): string {
  const parts = dateStr.split('-').map(Number)
  const year = parts[0]
  const month = parts[1] - 1
  const day = parts[2]

  const targetMonthIndex = month + months
  const targetYear = year + Math.floor(targetMonthIndex / 12)
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12

  const lastDayOfTargetMonth = new Date(targetYear, targetMonth + 1, 0).getDate()
  const clampedDay = Math.min(day, lastDayOfTargetMonth)

  return `${targetYear}-${String(targetMonth + 1).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`
}

export function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-100)
}

export const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif',
])

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024 // 5 MB
