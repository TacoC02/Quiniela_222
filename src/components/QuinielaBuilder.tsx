import { useEffect, useState } from 'react'
import api from '../api'

export default function QuinielaBuilder({ token, participant }: { token: string; participant: any }){
  const [bracket, setBracket] = useState<any[]>([])
  const [selections, setSelections] = useState<Record<number,number>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string|null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(()=>{
    setLoading(true); setError(null)
    api.getBracket(token).then((r:any)=>setBracket(r.bracket||[])).catch(e=>setError(e?.message||JSON.stringify(e))).finally(()=>setLoading(false))
  },[token])

  function togglePick(matchId:number, teamId:number){
    setSelections(s=>({ ...s, [matchId]: s[matchId]===teamId? undefined as any : teamId }))
  }

  async function submit(){
    setSubmitting(true)
    try{
      const predictions = Object.entries(selections).map(([matchId, predictedWinnerId])=>({ matchId: Number(matchId), predictedWinnerId }))
      await api.postQuiniela(token, { participantId: participant.idParticipant, predictions })
      alert('Quiniela enviada correctamente')
    }catch(e:any){
      alert('Error: '+ (e?.message||JSON.stringify(e)))
    }finally{ setSubmitting(false) }
  }

  if(loading) return <div>Cargando bracket...</div>
  if(error) return <div style={{color:'red'}}>{error}</div>

  return (
    <div>
      <h2>Crear Quiniela — {participant.name}</h2>
      {bracket.map((stage:any)=>(
        <div key={stage.stage} style={{marginBottom:16}}>
          <h4>{stage.stage}</h4>
          <ul>
            {stage.matches.map((m:any)=>(
              <li key={m.idMatch} style={{marginBottom:6}}>
                <span>{m.homeTeam?.name || 'TBD'} vs {m.awayTeam?.name || 'TBD'}</span>
                <div style={{display:'inline-block', marginLeft:8}}>
                  { (m.homeTeam || m.awayTeam) ? (
                    <>
                      {m.homeTeam && <button onClick={()=>togglePick(m.idMatch, m.homeTeam.idFootballTeam)} style={{background: selections[m.idMatch]===m.homeTeam.idFootballTeam? '#cfc':'#fff'}}>{m.homeTeam.name}</button>}
                      {m.awayTeam && <button onClick={()=>togglePick(m.idMatch, m.awayTeam.idFootballTeam)} style={{background: selections[m.idMatch]===m.awayTeam.idFootballTeam? '#cfc':'#fff', marginLeft:6}}>{m.awayTeam.name}</button>}
                    </>
                  ) : <em>Partido sin definir (placeholder)</em> }
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <button disabled={submitting} onClick={submit}>Enviar quiniela</button>
    </div>
  )
}
