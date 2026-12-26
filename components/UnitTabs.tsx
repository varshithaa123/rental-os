'use client'

import { useState } from 'react'
import { Wallet, Wrench, Camera, FileSearch } from 'lucide-react'

type TabKey = 'rent' | 'maintenance' | 'inspections' | 'leases'

export function UnitTabs({
  counts,
  hasTenant,
  rentPanel,
  maintenancePanel,
  inspectionsPanel,
  leasesPanel,
}: {
  counts: {
    rent: number
    openTickets: number
    tickets: number
    inspections: number
    leases: number
  }
  hasTenant: boolean
  rentPanel: React.ReactNode
  maintenancePanel: React.ReactNode
  inspectionsPanel: React.ReactNode
  leasesPanel: React.ReactNode
}) {
  const defaultTab: TabKey = hasTenant
    ? 'rent'
    : counts.openTickets > 0
    ? 'maintenance'
    : 'inspections'
  const [active, setActive] = useState<TabKey>(defaultTab)

  const tabs: {
    key: TabKey
    label: string
    icon: React.ReactNode
    badge?: number
    alert?: boolean
  }[] = [
    {
      key: 'rent',
      label: 'Rent Ledger',
      icon: <Wallet className="h-3.5 w-3.5" />,
      badge: counts.rent,
    },
    {
      key: 'maintenance',
      label: 'Maintenance',
      icon: <Wrench className="h-3.5 w-3.5" />,
      badge: counts.openTickets > 0 ? counts.openTickets : counts.tickets,
      alert: counts.openTickets > 0,
    },
    {
      key: 'inspections',
      label: 'Inspections',
      icon: <Camera className="h-3.5 w-3.5" />,
      badge: counts.inspections,
    },
    {
      key: 'leases',
      label: 'Lease Analyzer',
      icon: <FileSearch className="h-3.5 w-3.5" />,
      badge: counts.leases,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto -mx-1 px-1">
        <div
          role="tablist"
          className="inline-flex min-w-full sm:min-w-0 items-center gap-1 rounded-xl bg-zinc-100/90 p-1 border border-zinc-200/70"
        >
          {tabs.map((tab) => {
            const isActive = active === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.key)}
                className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-zinc-200/80'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none tabular-nums ${
                      tab.alert
                        ? 'bg-red-100 text-red-700'
                        : isActive
                        ? 'bg-zinc-100 text-zinc-700'
                        : 'bg-zinc-200/70 text-zinc-600'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className={active === 'rent' ? 'block' : 'hidden'}>{rentPanel}</div>
      <div className={active === 'maintenance' ? 'block' : 'hidden'}>{maintenancePanel}</div>
      <div className={active === 'inspections' ? 'block' : 'hidden'}>{inspectionsPanel}</div>
      <div className={active === 'leases' ? 'block' : 'hidden'}>{leasesPanel}</div>
    </div>
  )
}
