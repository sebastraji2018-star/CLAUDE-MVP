import { createClient } from '@/lib/supabase/server'

/** Devuelve el uuid del usuario autenticado, o null. No lanza. */
export async function getUserId(): Promise<string | null> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return user?.id ?? null
  } catch {
    return null
  }
}
