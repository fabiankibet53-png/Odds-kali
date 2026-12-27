import { supabase } from '../../lib/supabase'

export const dynamic = 'force-dynamic'

export default async function SitesPage() {
  const { data, error } = await supabase
    .from('sites')
    .select('*')

  const sites = data ?? []

  if (error) {
    return (
      <main style={{ padding: 20 }}>
        <h1>Sites</h1>
        <p>Error: {error.message}</p>
      </main>
    )
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>Sites</h1>

      {sites.length === 0 ? (
        <p>No sites yet.</p>
      ) : (
        sites.map((site) => (
          <div key={site.id} style={{ marginBottom: 16 }}>
            <h2>{site.name || site.title || 'Untitled site'}</h2>
            <p>{site.description || site.location || ''}</p>
          </div>
        ))
      )}
    </main>
  )
}
