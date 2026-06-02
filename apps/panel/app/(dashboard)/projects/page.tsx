import Link from 'next/link'
import { LayoutGrid, AlertTriangle } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { EmptyState } from '@/components/EmptyState'
import { NewProjectDialog } from '@/components/projects/NewProjectDialog'
import { Badge } from '@/components/ui/badge'
import { listProjects } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function ProjectsPage() {
  const result = await listProjects()

  return (
    <div>
      <TopBar title="Proyectos" />
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Proyectos de clientes</h2>
            <p className="text-sm text-muted-foreground">
              Cada proyecto reúne diagnóstico, branding, web, métricas, campañas y dashboards.
            </p>
          </div>
          <NewProjectDialog />
        </div>

        {!result.ok ? (
          <div className="rounded-md border border-amber-300 bg-amber-50 p-4 text-sm flex gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
            <div>
              <p className="font-medium text-amber-800">Base de datos no disponible</p>
              <p className="text-amber-700 mt-0.5">
                Configura Supabase (<code>DATABASE_URL</code> y claves en <code>.env.local</code>) y
                corre las migraciones para empezar a crear proyectos.
              </p>
            </div>
          </div>
        ) : result.data.length === 0 ? (
          <EmptyState
            icon={LayoutGrid}
            title="Aún no hay proyectos"
            description='Crea tu primer cliente con "Nuevo proyecto".'
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {result.data.map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="rounded-lg border p-4 hover:border-foreground/30 hover:bg-accent/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium text-sm">{p.name}</span>
                  <Badge variant="secondary" className="text-[10px]">
                    {p.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {[p.businessType, p.city].filter(Boolean).join(' · ') || 'Sin datos'}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
