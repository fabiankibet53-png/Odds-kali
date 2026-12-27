'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Packages({ params }) {
  const site = decodeURIComponent(params.site)
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function load() {
      const { data: userData } = await supabase.auth.getUser()
      if (!userData.user) { router.push('/'); return }

      const { data } = await supabase
        .from('packages')
        .select('id, title, site, price')
        .eq('site', site)
        .eq('active', true)
        .order('price', { ascending: true })

      setPackages(data || [])
      setLoading(false)
    }
    load()
  }, [site])

  async function pay(pkg) {
    const { data: userData } = await supabase.auth.getUser()
    if (!userData.user) return alert('Login kwanza')

    const { error } = await supabase.from('orders').insert({
      user_id: userData.user.id,
      package_id: pkg.id,
      status: 'pending'
    })

    if (error) return alert(error.message)

    alert(`Umechagua ${pkg.title} ya KSh ${pkg.price}. Payment ya Lipwa tuta-connect next, kwa sasa order imeundwa.`)
    router.push('/my-odds')
  }

  if (loading) return <p>Inaload packages...</p>

  return (
    <div>
      <a href="/sites" className="yellow">← Rudi kuchagua site</a>
      <h2 style={{marginTop:16}}>{site} Packages</h2>
      <p style={{color:'#aaa'}}>Lipa package, odds na booking code zitafunguka kwa My Odds.</p>

      {packages.length === 0 && (
        <div className="card">
          <h3>Hakuna package bado</h3>
          <p style={{color:'#aaa'}}>Admin bado haja-upload odds za {site} za leo. Jaribu baadaye ama tuulize WhatsApp.</p>
        </div>
      )}

      {packages.map(pkg => (
        <div key={pkg.id} className="card">
          <h3>{pkg.title}</h3>
          <p style={{fontSize:22}}>KSh <span className="yellow" style={{fontWeight:'bold'}}>{pkg.price}</span></p>
          <p style={{color:'#aaa'}}>Odds zimefichwa mpaka ulipe.</p>
          <button className="btn" onClick={() => pay(pkg)}>
            Lipa na M-PESA
          </button>
        </div>
      ))}
    </div>
  )
}
