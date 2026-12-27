'use client'
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [isLogin, setIsLogin] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    const cleanPhone = phone.trim()
    const email = cleanPhone + '@nmechambua.co.ke'

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) { alert('Phone ama password si sahihi'); setLoading(false); return }
    } else {
      if (password !== confirm) { alert('Passwords hazifanani'); setLoading(false); return }
      if (password.length < 6) { alert('Password iwe angalau 6 characters'); setLoading(false); return }

      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) { alert(error.message); setLoading(false); return }

      if (data.user) {
        await supabase.from('profiles').insert({
          id: data.user.id,
          name: name,
          phone: cleanPhone
        })
      }
    }
    router.push('/sites')
  }

  return (
    <div style={{maxWidth:420, margin:'30px auto'}}>
      <h1 style={{textAlign:'center'}}>Karibu <span className="yellow">Nmechambua</span></h1>
      <p style={{textAlign:'center',color:'#aaa'}}>Odds zilizochambuliwa, chagua site yako upate booking code.</p>

      <div className="card">
        <h2>{isLogin ? 'Login' : 'Create Account'}</h2>
        <form onSubmit={submit}>
          {!isLogin && (
            <input placeholder="Full Name" required value={name} onChange={e=>setName(e.target.value)} />
          )}
          <input placeholder="Phone e.g. 0712345678" required value={phone} onChange={e=>setPhone(e.target.value)} />
          <input type="password" placeholder="Password" required value={password} onChange={e=>setPassword(e.target.value)} />
          {!isLogin && (
            <input type="password" placeholder="Confirm Password" required value={confirm} onChange={e=>setConfirm(e.target.value)} />
          )}
          <button className="btn" disabled={loading}>
            {loading ? 'Subiri...' : isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <p onClick={()=>setIsLogin(!isLogin)} style={{textAlign:'center',cursor:'pointer',marginTop:18}}>
          {isLogin ? 'Huna account? ' : 'Uko na account? '}
          <span className="yellow" style={{fontWeight:'bold'}}>{isLogin ? 'Register' : 'Login'}</span>
        </p>
      </div>
    </div>
  )
}
