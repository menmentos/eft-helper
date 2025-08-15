export const API = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';
export const WS = process.env.NEXT_PUBLIC_REALTIME_WS || 'ws://localhost:3002/ws';
export async function getJSON(path: string) { const r = await fetch(`${API}${path}`, { cache: 'no-store' }); return r.json(); }
export async function postJSON(path: string, body: any) { const r = await fetch(`${API}${path}`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)}); return r.json(); }
