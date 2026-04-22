import { useState, useEffect } from 'react';
import { DEFAULT_ROSTER } from '../data/defaultRoster.js';

const KEY = 'dinamo-pinta-roster';
const SETTINGS_KEY = 'dinamo-pinta-settings';

export function useRoster() {
  const [players, setPlayers] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      return saved ? JSON.parse(saved) : DEFAULT_ROSTER;
    } catch { return DEFAULT_ROSTER; }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? JSON.parse(saved) : { formation: '4-3-3', maxPerTeam: 3 };
    } catch { return { formation: '4-3-3', maxPerTeam: 3 }; }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const addPlayer = (p) => setPlayers(ps => [...ps, { ...p, id: Date.now() }]);
  const removePlayer = (id) => setPlayers(ps => ps.filter(p => p.id !== id));
  const updatePlayer = (id, updates) => setPlayers(ps => ps.map(p => p.id === id ? { ...p, ...updates } : p));
  const resetRoster = () => setPlayers(DEFAULT_ROSTER);

  const updateSettings = (updates) => setSettings(s => ({ ...s, ...updates }));

  return { players, addPlayer, removePlayer, updatePlayer, resetRoster, settings, updateSettings };
}
