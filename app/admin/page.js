'use client'
import { useEffect, useState } from 'react'
import { supabase, BETTING_SITES } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Admin() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [packages, setPackages] = useState([])
  const [orders, setOrders] = useState([])
  const [form, setForm] = useState({title:'', site:'SportPesa', price:'', booking_code:'', odds_text:''})
  const [settings, setSettings] = useState({whatsapp:'', payment_account:''})
  const router = useRouter()

  async function load() {
    const { data: userData } = await supabase.auth.getUser()
    if (!userData.user) { router.push('/'); return }

    const { data: profile } = await supabase.from('profiles').select('is_admin').eq('id', userData.user.id).single()
    if (!profile?.is_admin) { alert('Wewe si admin'); router.push('/sites'); return }
    setIsAdmin(true)

    const { data: pkgs } = await supabase.from('packages').select('*').order('created_at', {ascending:false})
    setPackages(pkgs || [])

    const { data: ords } = await supabase.from('orders').select('id,status,created_at,packages(title,site,price)').order('created_at', {ascending:false}).limit(20)
    setOrders(ords || [])

    const { data: set } = await supabase.from('settings').select('*').eq('id',1).single()
    if (set) setSettings(set)
  }

  useEffect(() => { load() }, [])

  async function addPackage(e) {
    e.preventDefault()
    const { error } = await supabase.from('packages').insert({
      title: form.title,
      site: form.site,
      price: parseInt(form.price),
      booking_code: form.booking_code,
      odds_text: form.odds_text,
      active: true
    })
    if (error) return alert(error.message)
    alert('Package imepublish!')
    setForm({title:'', site:'SportPesa', price:'', booking_code:'', odds_text:''})
    load()
  }

  async function deletePackage(id) {
    if (!confirm('Delete hii package?')) return
    await supabase.from('packages').delete().eq('id', id)
    load()
  }

  async function saveSettings(e) {
    e.preventDefault()
    const { error } = await supabase.from('settings').update({
      whatsapp: settings.whatsapp,
      payment_account: settings.payment_account
    }).eq('id', 1)
    if (error) return alert(error.message)
    alert('Settings zimesave!')
  }

  async function markPaid(id) {
    await supabase.from('orders').update({status:'paid'}).eq('id', id)
    alert('Order imefunguliwa kwa customer')
    load()
  }

  if (!isAdmin) return <p>Inacheck admin...</p>

  return (
    <div>
      <h2>Admin Panel 🔐</h2>

      <div className="card">
        <h3>Upload Fixed Odds / Package Mpya</h3>
        <form onSubmit={addPackage}>
          <input placeholder="Title e.g. Leo Fixed 5 Odds" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
          <select value={form.site} onChange={e=>setForm({...form,site:e.target.value})}>
            {BETTING_SITES.map(s => <option key={s}>{s}</option>)}
          </select>
          <input type="number" placeholder="Price KSh e.g. 200" required value={form.price} onChange={e=>setForm({...form,price:e.target.value})} />
          <input placeholder="Booking Code" value={form.booking_code} onChange={e=>setForm({...form,booking_code:e.target.value})} />
          <textarea rows="6" placeholder={"Andika matches hapa:\nArsenal vs Chelsea - Over 2.5\nReal Madrid vs Barca - GG"} required value={form.odds_text} onChange={e=>setForm({...form,odds_text:e.target.value})} />
          <button className="btn">Publish Package</button>
        </form>
      </div>

      <div className="card">
        <h3>Settings</h3>
        <form onSubmit={saveSettings}>
          <label>WhatsApp Number</label>
          <input placeholder="254712345678" value={settings.whatsapp || ''} onChange={e=>setSettings({...settings,whatsapp:e.target.value})} />
          <label>Payment Account (Till / Paybill)</label>
          <input placeholder="e.g. Till 123456" value={settings.payment_account || ''} onChange={e=>setSettings({...settings,payment_account:e.target.value})} />
          <button className="btn">Save Settings</button>
        </form>
      </div>

      <div className="card">
        <h3>Orders za Mwisho</h3>
        {orders.map(o => (
          <div key={o.id} style={{borderBottom:'1px solid #333',padding:'12px 0'}}>
            <p>{o.packages?.site} - {o.packages?.title} - KSh {o.packages?.price}</p>
            <p style={{color: o.status==='paid' ? '#25D366' : '#facc15'}}>{o.status}</p>
            {o.status !== 'paid' && (
              <button onClick={()=>markPaid(o.id)} style={{background:'#25D366',border:0,padding:'10px 16px',borderRadius:8,fontWeight:'bold'}}>
                Mark as Paid / Fungua Odds
              </button>
            )}
          </div>
        ))}
      </div>

      <h3>Packages Zako</h3>
      {packages.map(p => (
        <div key={p.id} className="card">
          <b>{p.site}</b> - {p.title} - KSh {p.price}
          <button onClick={()=>deletePackage(p.id)} style={{float:'right',background:'red',color:'#fff',border:0,padding:'8px 12px',borderRadius:8}}>Delete</button>
          <p style={{color:'#aaa'}}>Code: {p.booking_code}</p>
        </div>
      ))}
    </div>
  )
}
