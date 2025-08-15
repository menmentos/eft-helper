'use client';
import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { API, WS, getJSON } from '../../lib/api';

type GameMap = { code:string, title:string, bounds:{min:[number,number], max:[number,number]}, layers:any[] };
type Sighting = { id:string, boss:string, mapCode:string, x:number, y:number, accuracy:number, ts:string };

export default function MapPage({ params }: { params: { code: string } }) {
  const { code } = params;
  const [gameMap, setGameMap] = useState<GameMap | null>(null);
  const [sightings, setSightings] = useState<Sighting[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(()=>{
    getJSON(`/maps/${code}`).then(setGameMap);
    getJSON(`/boss/reports?map=${code}`).then(setSightings);
    const ws = new WebSocket(WS);
    ws.onmessage = (ev)=>{
      const msg = JSON.parse(ev.data);
      if (msg.event === 'sighting' && msg.payload.mapCode === code) setSightings(s=>[msg.payload, ...s]);
    };
    return ()=> ws.close();
  },[code]);

  useEffect(()=>{
    if (!ref.current || !gameMap) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: { version:8, sources:{osm:{type:'raster', tiles:[process.env.NEXT_PUBLIC_MAP_TILE_URL||'https://tile.openstreetmap.org/{z}/{x}/{y}.png'], tileSize:256}}, layers:[{id:'osm',type:'raster',source:'osm'}] },
      center:[37.62,55.75], zoom:11
    });
    return ()=> map.remove();
  },[gameMap]);

  return (
    <section>
      <h1>{gameMap?.title || code}</h1>
      <div className="panel"><div ref={ref} className="map"></div></div>
      <div className="panel">
        <strong>Свежие наблюдения</strong>
        <ul>{sightings.map((s,i)=>(<li key={i}>[{new Date(s.ts).toLocaleTimeString('ru-RU')}] {s.boss} — ({s.x},{s.y}) точн. {s.accuracy}/5</li>))}</ul>
      </div>
    </section>
  );
}
