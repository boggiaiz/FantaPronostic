import { useState, useEffect } from 'react';

const API_KEY = import.meta.env.VITE_FOOTBALL_API_KEY;
const BASE = 'https://api.football-data.org/v4';

// Cache semplice in memoria per non sprecare le 10 req/minuto del piano free
const cache = {};
const CACHE_TTL = 5 * 60 * 1000; // 5 minuti

async function fetchFootball(path) {
  if (!API_KEY) return null;
  const now = Date.now();
  if (cache[path] && now - cache[path].ts < CACHE_TTL) return cache[path].data;
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { 'X-Auth-Token': API_KEY }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    cache[path] = { data, ts: now };
    return data;
  } catch (e) {
    console.warn('Football API error:', e.message);
    return null;
  }
}

export function useStandings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchFootball('/competitions/SA/standings').then(d => {
      setData(d);
      setLoading(false);
    });
  }, []);
  return { standings: data?.standings?.[0]?.table || [], loading, hasKey: !!API_KEY };
}

export function useFixtures() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchFootball('/competitions/SA/matches?status=SCHEDULED,LIVE,IN_PLAY,FINISHED&limit=10').then(d => {
      setData(d);
      setLoading(false);
    });
  }, []);
  return { matches: data?.matches || [], loading, hasKey: !!API_KEY };
}

export function useCurrentMatchday() {
  const [matchday, setMatchday] = useState(null);
  useEffect(() => {
    fetchFootball('/competitions/SA').then(d => {
      setMatchday(d?.currentSeason?.currentMatchday || null);
    });
  }, []);
  return matchday;
}
