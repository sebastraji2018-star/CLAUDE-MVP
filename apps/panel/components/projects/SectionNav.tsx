'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { SECTION_KEYS, SECTION_META } from '@claude-mvp/shared'

export function SectionNav({ projectId }: { projectId: string }) {
  const pathname = usePathname()
  return (
    <nav className="flex gap-1 border-b px-4 overflow-x-auto">
      {SECTION_KEYS.map((key) => {
        const href = `/projects/${projectId}/${key}`
        const active = pathname === href
        return (
          <Link
            key={key}
            href={href}
            className={cn(
              'px-3 py-2.5 text-sm whitespace-nowrap border-b-2 -mb-px transition-colors',
              active
                ? 'border-foreground font-medium'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {SECTION_META[key].label}
          </Link>
        )
      })}
    </nav>
  )
}
