import { notFound } from 'next/navigation'
import { FileText, AlertTriangle } from 'lucide-react'
import { SectionChat } from '@/components/sections/SectionChat'
import { EmptyState } from '@/components/EmptyState'
import { isSectionKey, SECTION_META, type RequestStatus } from '@claude-mvp/shared'
import { getSection, listRequests } from '@/lib/queries'
import { decideRequestAction } from '@/app/(dashboard)/projects/actions'

export const dynamic = 'force-dynamic'

const STATUS_STYLES: Record<RequestStatus, string> = {
  pending: 'bg-slate-100 text-slate-600',
  in_progress: 'bg-blue-100 text-blue-700',
  needs_approval: 'bg-amber-100 text-amber-700',
  done: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-rose-100 text-rose-700',
  error: 'bg-rose-100 text-rose-700',
}

const STATUS_LABELS: Record<RequestStatus, string> = {
  pending: 'Pendiente',
  in_progress: 'En curso',
  needs_approval: 'Por aprobar',
  done: 'Listo',
  rejected: 'Rechazado',
  error: 'Error',
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ id: string; section: string }>
}) {
  const { id, section } = await params
  if (!isSectionKey(section)) notFound()

  const meta = SECTION_META[section]
  const [sectionResult, requestsResult] = await Promise.all([
    getSection(id, section),
    listRequests(id, section),
  ])

  const content = sectionResult.ok ? sectionResult.data?.content : null
  const hasContent = content && Object.keys(content as object).length > 0
  const requests = requestsResult.ok ? requestsResult.data : []

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold">{meta.label}</h2>
        <p className="text-sm text-muted-foreground">{meta.description}</p>
      </div>

      {/* Contenido / entregable de la sección */}
      <section>
        {!sectionResult.ok ? (
          <div className="rounded-md border border-amber-300 bg-amber-50 p-4 text-sm flex gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
            <span className="text-amber-700">
              No se pudo leer la sección (¿Supabase configurado?).
            </span>
          </div>
        ) : hasContent ? (
          <pre className="rounded-lg border bg-muted/40 p-4 text-xs overflow-x-auto">
            {JSON.stringify(content, null, 2)}
          </pre>
        ) : (
          <EmptyState
            icon={FileText}
            title="Sección vacía"
            description="Pide algo abajo y el agente generará el entregable aquí."
          />
        )}
      </section>

      {/* Chat por sección */}
      <SectionChat projectId={id} section={section} agentLabel={meta.agent} />

      {/* Historial de solicitudes */}
      {requests.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-xs font-medium uppercase text-muted-foreground tracking-wide">
            Historial
          </h3>
          <ul className="space-y-2">
            {requests.map((r) => {
              const status = r.status as RequestStatus
              return (
                <li key={r.id} className="rounded-md border p-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <p className="flex-1">{r.instruction}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLES[status] ?? STATUS_STYLES.pending}`}
                    >
                      {STATUS_LABELS[status] ?? status}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    {r.agentKey} · {new Date(r.createdAt).toLocaleString('es-CL')}
                  </p>
                  {status === 'needs_approval' && (
                    <form action={decideRequestAction} className="flex gap-2 mt-2">
                      <input type="hidden" name="requestId" value={r.id} />
                      <input type="hidden" name="projectId" value={id} />
                      <input type="hidden" name="section" value={section} />
                      <button
                        name="decision"
                        value="approve"
                        className="rounded-md bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-700"
                      >
                        Aprobar
                      </button>
                      <button
                        name="decision"
                        value="reject"
                        className="rounded-md border px-3 py-1 text-xs font-medium hover:bg-accent"
                      >
                        Rechazar
                      </button>
                    </form>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
