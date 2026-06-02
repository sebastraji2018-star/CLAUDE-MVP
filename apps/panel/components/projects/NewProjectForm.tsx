'use client'

import { useActionState } from 'react'
import { createProjectAction, type ActionState } from '@/app/(dashboard)/projects/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const initial: ActionState = {}

export function NewProjectForm({ onDone }: { onDone?: () => void }) {
  const [state, formAction, pending] = useActionState(createProjectAction, initial)

  return (
    <form action={formAction} className="space-y-3" onSubmit={() => onDone?.()}>
      <div className="space-y-1.5">
        <Label htmlFor="name">Nombre del cliente *</Label>
        <Input id="name" name="name" placeholder="Lavandería Norte" required />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="businessType">Rubro</Label>
          <Input id="businessType" name="businessType" placeholder="Lavandería" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="city">Ciudad</Label>
          <Input id="city" name="city" placeholder="Santiago" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="website">Sitio web</Label>
          <Input id="website" name="website" type="url" placeholder="https://..." />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="instagram">Instagram</Label>
          <Input id="instagram" name="instagram" placeholder="@cuenta" />
        </div>
      </div>
      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? 'Creando...' : 'Crear proyecto'}
      </Button>
    </form>
  )
}
