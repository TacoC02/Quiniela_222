const BASE = import.meta.env.VITE_API_URL || 'https://hackathon-quiniela.onrender.com'

function headers(token?: string) {
  const h: Record<string,string> = { 'Content-Type': 'application/json' }
  if (token) h['x-team-token'] = token
  return h
}

export async function postParticipant(token: string, body: { name: string; photoUrl?: string }) {
  const res = await fetch(`${BASE}/participants`, { method: 'POST', headers: headers(token), body: JSON.stringify(body) })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function getParticipants(token: string) {
  const res = await fetch(`${BASE}/participants`, { headers: headers(token) })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function getBracket(token: string) {
  const res = await fetch(`${BASE}/matches/bracket`, { headers: headers(token) })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function postQuiniela(token: string, body: { participantId: number; predictions: Array<{ matchId:number; predictedWinnerId:number }> }) {
  const res = await fetch(`${BASE}/quiniela`, { method: 'POST', headers: headers(token), body: JSON.stringify(body) })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function getQuiniela(token: string, participantId: number|string) {
  const res = await fetch(`${BASE}/quiniela/${participantId}`, { headers: headers(token) })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function getQuinielaMock(token?: string) {
  const res = await fetch(`${BASE}/quiniela/mock`, { headers: headers(token) })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function getLeaderboardToken(token: string) {
  const res = await fetch(`${BASE}/leaderboard/token`, { headers: headers(token) })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function getLeaderboardGeneral(token?: string) {
  const res = await fetch(`${BASE}/leaderboard/general`, { headers: headers(token) })
  if (!res.ok) throw await res.json()
  return res.json()
}

export default {
  postParticipant,
  getParticipants,
  getBracket,
  postQuiniela,
  getQuiniela,
  getQuinielaMock,
  getLeaderboardToken,
  getLeaderboardGeneral,
}
