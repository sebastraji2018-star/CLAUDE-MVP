import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { SectionNav } from '@/components/projects/SectionNav'
import { Badge } from '@/components/ui/badge'
import { getProject } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const result = await getProject(id)

  if (result.ok && !result.data) notFound()

  const project = result.ok ? result.data : null

  return (
    <div className="flex flex-col h-screen">
      <header className="border-b px-4 py-3 flex items-center gap-3">
        <Link
          href="/projects"
          className="text-muted-foreground hover:text-foreground"
          aria-label="Volver a proyectos"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold">{project?.name ?? 'Proyecto'}</h1>
            {project && (
              <Badge variant="secondary" className="text-[10px]">
                {project.status}
              </Badge>
            )}
          </div>
          {project && (
            <p className="text-xs text-muted-foreground">
              {[project.businessType, project.city].filter(Boolean).join(' · ') || 'Sin datos'}
            </p>
          )}
        </div>
      </header>
      <SectionNav projectId={id} />
      <div className="flex-1 overflow-y-auto">{children}</div>
    </div>
  )
}
