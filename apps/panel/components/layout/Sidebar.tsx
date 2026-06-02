'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutGrid, Plug } from 'lucide-react'

const navItems = [
  { href: '/projects', icon: LayoutGrid, label: 'Proyectos' },
  { href: '/conexiones', icon: Plug, label: 'Conexiones' },
] as const

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex flex-col w-56 border-r bg-background h-screen fixed left-0 top-0">
      <div className="p-4 border-b">
        <span className="font-semibold text-sm tracking-tight">El Panel</span>
        <p className="text-[11px] text-muted-foreground mt-0.5">Agencia · branding + automatización</p>
      </div>
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                active
                  ? 'bg-accent text-accent-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
