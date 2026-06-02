import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { getIntegrations } from '@claude-mvp/integrations'

export const dynamic = 'force-dynamic'

export default function ConexionesPage() {
  const integrations = getIntegrations()

  return (
    <div>
      <TopBar title="Conexiones" />
      <div className="p-6 max-w-3xl mx-auto space-y-4">
        <p className="text-sm text-muted-foreground">
          Estado de las integraciones. Las que requieren credenciales quedan pendientes hasta que
          las entregues. Nunca inventamos tokens.
        </p>
        <ul className="space-y-2">
          {integrations.map((it) => (
            <li
              key={it.key}
              className="rounded-lg border p-4 flex items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{it.label}</span>
                  {it.sensitive && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-amber-700 bg-amber-100 rounded-full px-2 py-0.5">
                      <AlertTriangle className="h-3 w-3" /> requiere confirmación
                    </span>
                  )}
                </div>
                {it.status === 'unconfigured' && it.missingEnv.length > 0 && (
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Falta: <code>{it.missingEnv.join(', ')}</code>
                  </p>
                )}
              </div>
              {it.status === 'configured' ? (
                <span className="inline-flex items-center gap-1.5 text-sm text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Conectado
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <XCircle className="h-4 w-4" /> Pendiente
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
