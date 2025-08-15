import { getJSON } from '../lib/api';
type Item = { id:string, name:string, shortName?:string, slots:number, fleaPrice:number, valueScore:number };
export default async function ItemsPage() {
  const items: Item[] = await getJSON('/items');
  return (
    <section>
      <h1>Предметы</h1>
      <div className="panel">
        <table className="table">
          <thead><tr><th>Название</th><th>Сокр.</th><th>Слоты</th><th>Flea</th><th>Ценность</th></tr></thead>
          <tbody>{items.map(i=>(<tr key={i.id}><td>{i.name}</td><td>{i.shortName||'-'}</td><td>{i.slots}</td><td>{i.fleaPrice.toLocaleString('ru-RU')}</td><td><span className="badge">{Math.round(i.valueScore)}</span></td></tr>))}</tbody>
        </table>
      </div>
    </section>
  );
}
