'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function MyOdds() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function load() {
      const { data: userData } = await supabase.auth.getUser()
      if (!userData.user) { router.push('/'); return }

      const { data } = await supabase
        .from('orders')
        .select('id, status, created_at, packages(title, site, price, odds_text, booking_code)')
        .eq('user_id', userData.user.id)
        .order('created_at', { ascending: false })

      setOrders(data || [])
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <p>Inaload odds zako...</p>

  return (
    <div>
      <a href="/sites" className="yellow">← Chagua site ingine</a>
      <h2 style={{marginTop:16}}>My Odds</h2>

      {orders.length === 0 && (
        <div className="card">
          <p>Bado hujanunua package yoyote.</p>
          <a href="/sites"><button className="btn">Nunua Odds</button></a>
        </div>
      )}

      {orders.map(order => (
        <div key={order.id} className="card">
          <h3>{order.packages?.title}</h3>
          <p style={{color:'#aaa'}}>{order.packages?.site} • KSh {order.packages?.price}</p>

          {order.status === 'paid' ? (
            <div>
              <p style={{background:'#111',padding:14,borderRadius:10}}>
                Booking Code: <b className="yellow" style={{fontSize:20}}>{order.packages?.booking_code}</b>
              </p>
              <pre style={{whiteSpace:'pre-wrap',fontFamily:'Arial',lineHeight:1.6}}>
                {order.packages?.odds_text}
              </pre>
            </div>
          ) : (
            <div>
              <p style={{color:'#facc15'}}>⏳ Payment pending</p>
              <p style={{color:'#aaa'}}>Kama umeshalipa na haijafunguka, tuma screenshot WhatsApp tukufungulie.</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
