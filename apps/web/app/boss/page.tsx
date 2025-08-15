'use client';
import { useEffect, useState } from 'react';
import { WS, getJSON } from '../lib/api';
type Sighting = { id:string, boss:string, mapCode:string, x:number, y:number, accuracy:number, ts:string };
export default function BossPage() {
  const [reports, setReports] = useState<Sighting[]>([]);
  useEffect(()=>{
    getJSON('/boss/reports').then(setReports);
    const ws = new WebSocket(WS);
    ws.onmessage = (ev)=>{
      const msg = JSON.parse(ev.data);
      if (msg.event === 'sighting') setReports(r=>[msg.payload, ...r]);
    };
    return ()=> ws.close();
  },[]);
  return (
    <section>
      <h1>Кочующие боссы — лента</h1>
      <div className="panel">
        <ul>{reports.map((r, i)=>(<li key={i}>[{new Date(r.ts).toLocaleTimeString('ru-RU')}] <span className="badge">{r.boss}</span> — {r.mapCode} ({r.x},{r.y})</li>))}</ul>
      </div>
    </section>
  );
}
