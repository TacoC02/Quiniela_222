import { useState } from 'react'
import api from '../api'

export default function Register({ onRegistered }: { onRegistered: (participant: any, token: string) => void }) {
  const [name, setName] = useState('')
  const [token, setToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: any) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const participant = await api.postParticipant(token, { name })
      onRegistered(participant, token)
    } catch (err: any) {
      setError(typeof err === 'string' ? err : err?.message || JSON.stringify(err))
    } finally { setLoading(false) }
  }

  return (
    <div>
      <h2>Registrar participante</h2>
      <form onSubmit={submit}>
        <div>
          <label>Token de equipo</label>
          <input value={token} onChange={e=>setToken(e.target.value)} placeholder="TEAM-TOKEN-001" required />
        </div>
        <div>
          <label>Nombre</label>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Juan Pérez" required />
        </div>
        <button disabled={loading}>{loading? 'Registrando...':'Registrar'}</button>
      </form>
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  )
}
