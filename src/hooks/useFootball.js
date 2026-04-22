import { useState, useEffect } from 'react'

const API_KEY = import.meta.env.VITE_FOOTBALL_API_KEY || ''
const BASE    = 'https://api.football-data.org/v4'
const SERIE_A = 'SA'

const cache = {}

async function apiFetch(path) {
  if (cache[path]) return cache[path]
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'X-Auth-Token': API_KEY }
  })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  const data = await res.json()
  cache[path] = data
  return data
}

// ─── Classifica Serie A ──────────────────────────────────────────────
export function useStandings() {
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    if (!API_KEY) { setLoading(false); setError('no_key'); return }
    apiFetch(`/competitions/${SERIE_A}/standings`)
      .then(d => setData(d.standings?.[0]?.table || []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}

// ─── Prossime partite Serie A ────────────────────────────────────────
export function useMatches() {
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    if (!API_KEY) { setLoading(false); setError('no_key'); return }
    apiFetch(`/competitions/${SERIE_A}/matches?status=SCHEDULED&limit=10`)
      .then(d => setData(d.matches || []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}

// ─── Ultimi risultati ────────────────────────────────────────────────
export function useResults() {
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    if (!API_KEY) { setLoading(false); setError('no_key'); return }
    apiFetch(`/competitions/${SERIE_A}/matches?status=FINISHED&limit=10`)
      .then(d => setData(d.matches?.slice(-10).reverse() || []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
