'use client'

import { useActionState, useEffect, useRef } from 'react'
import { Send } from 'lucide-react'
import { createRequestAction, type ActionState } from '@/app/(dashboard)/projects/actions'
import { Button } from '@/components/ui/button'
import type { SectionKey } from '@claude-mvp/shared'

const initial: ActionState = {}

export function SectionChat({
  projectId,
  section,
  agentLabel,
}: {
  projectId: string
  section: SectionKey
  agentLabel: string
}) {
  const [state, formAction, pending] = useActionState(createRequestAction, initial)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (!pending && !state.error) formRef.current?.reset()
  }, [pending, state.error])

  return (
    <form ref={formRef} action={formAction} className="space-y-2">
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="section" value={section} />
      <div className="rounded-lg border bg-background focus-within:border-foreground/30 transition-colors">
        <textarea
          name="instruction"
          rows={3}
          required
          placeholder={`Pídele algo a ${agentLabel}… ej: "analiza la competencia en la zona"`}
          className="w-full resize-none bg-transparent p-3 text-sm outline-none"
        />
        <div className="flex items-center justify-between px-3 pb-2.5">
          <span className="text-[11px] text-muted-foreground">
            Lo ejecuta <strong>{agentLabel}</strong> · queda pendiente de tu aprobación
          </span>
          <Button type="submit" size="sm" className="gap-1.5" disabled={pending}>
            <Send className="h-3.5 w-3.5" />
            {pending ? 'Enviando...' : 'Enviar'}
          </Button>
        </div>
      </div>
      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
    </form>
  )
}
