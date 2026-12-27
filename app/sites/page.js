'use client'
import { useEffect, useState } from 'react'
import { supabase, BETTING_SITES } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Sites() {
  const [name, setName] = useState('')
  const router = useRouter()

  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getUser()
      if (!data.user) {
        router.push('/')
        return
      }
      const { data: profile } = await supabase
        .from('profiles')
        .select('name')
        .eq('id', data.user.id)
        .single()
      if (profile) setName(profile.name)
    }
    checkUser()
  }, [])

  async function logout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div>
      <h2>Karibu {name} 👋</h2>
      <p style={{color:'#aaa'}}>Chagua betting site unayotumia, tu kupe odds za hiyo site.</p>

      <div className="grid" style={{marginTop:20}}>
        {BETTING_SITES.map(site => (
          <a key={site} href={`/packages/${site}`} className="site">
            {site}
          </a>
        ))}
      </div>

      <button onClick={logout} style={{marginTop:30,background:'none',border:'1px solid #333',color:'#fff',padding:'12px 20px',borderRadius:10,width:'100%'}}>
        Logout
      </button>
    </div>
  )
}
