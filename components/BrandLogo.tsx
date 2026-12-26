import { Building2 } from 'lucide-react'

export function BrandLogo({
  inverted = false,
  size = 'md',
}: {
  inverted?: boolean
  size?: 'sm' | 'md'
}) {
  const iconBox = size === 'sm' ? 'h-7 w-7 rounded-lg' : 'h-8 w-8 rounded-lg'
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  const textSize = size === 'sm' ? 'text-sm' : 'text-[15px]'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconBox} inline-flex items-center justify-center transition ${
          inverted
            ? 'bg-white text-zinc-950 shadow-sm'
            : 'bg-zinc-950 text-white shadow-[0_1px_2px_rgba(0,0,0,0.2)] ring-1 ring-inset ring-white/10'
        }`}
      >
        <Building2 className={iconSize} />
      </span>
      <span
        className={`${textSize} font-semibold tracking-tight ${
          inverted ? 'text-white' : 'text-zinc-950'
        }`}
      >
        Rental OS
      </span>
    </span>
  )
}
