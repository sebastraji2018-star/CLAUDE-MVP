// ─────────────────────────────────────────────────────────────
// Conectores de integraciones externas.
// REGLA: cada conexión que requiera credenciales reporta su estado.
// Nunca inventamos tokens; si falta credencial, queda "unconfigured".
// ─────────────────────────────────────────────────────────────

export type IntegrationStatus = 'configured' | 'unconfigured'

export interface IntegrationInfo {
  key: string
  label: string
  status: IntegrationStatus
  /** env vars que faltan para activarlo */
  missingEnv: string[]
  /** acciones que pueden gastar dinero / publicar → requieren confirmación humana */
  sensitive: boolean
}

function check(envKeys: string[]): { status: IntegrationStatus; missingEnv: string[] } {
  const missingEnv = envKeys.filter((k) => !process.env[k])
  return { status: missingEnv.length === 0 ? 'configured' : 'unconfigured', missingEnv }
}

export function getIntegrations(): IntegrationInfo[] {
  return [
    { key: 'supabase', label: 'Supabase', sensitive: false, ...check(['NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_ANON_KEY', 'DATABASE_URL']) },
    { key: 'n8n', label: 'n8n', sensitive: false, ...check(['N8N_BASE_URL', 'N8N_API_KEY']) },
    { key: 'vercel', label: 'Vercel', sensitive: true, ...check(['VERCEL_TOKEN']) },
    { key: 'higgsfield', label: 'Higgsfield', sensitive: false, ...check(['HIGGSFIELD_API_KEY']) },
    { key: 'google_ads', label: 'Google Ads', sensitive: true, ...check(['GOOGLE_ADS_DEVELOPER_TOKEN', 'GOOGLE_ADS_CLIENT_ID', 'GOOGLE_ADS_CLIENT_SECRET']) },
    { key: 'meta_ads', label: 'Meta Ads', sensitive: true, ...check(['META_ADS_ACCESS_TOKEN', 'META_ADS_APP_ID']) },
    { key: 'instagram', label: 'Instagram', sensitive: true, ...check(['INSTAGRAM_ACCESS_TOKEN']) },
    { key: 'tiktok', label: 'TikTok', sensitive: true, ...check(['TIKTOK_ACCESS_TOKEN']) },
  ]
}
