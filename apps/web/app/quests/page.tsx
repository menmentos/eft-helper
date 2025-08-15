import { getJSON } from '../lib/api';
type Quest = { id:string, title:string, giver:string, objective:string, steps:any[] };
export default async function QuestsPage() {
  const quests: Quest[] = await getJSON('/quests');
  return (
    <section>
      <h1>Квесты</h1>
      {quests.map(q=> (
        <div className="panel" key={q.id}>
          <div style={{display:'flex',justifyContent:'space-between'}}>
            <strong>{q.title}</strong><span className="badge">{q.giver}</span>
          </div>
          <p style={{color:'#b8b8b8'}}>{q.objective}</p>
          <ul>{q.steps.map((s,idx)=>(<li key={idx}>Шаг {idx+1}: {s.action} <em style={{color:'#9e9e9e'}}>({s.note})</em></li>))}</ul>
        </div>
      ))}
    </section>
  );
}
