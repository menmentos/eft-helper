export default function Page() {
  return (
    <section>
      <h1>EFT MEGA — комбайн выживания</h1>
      <p>Карты, квесты, предметы, цены и лайв-трекер кочующих боссов. PWA — оффлайн-доступ.</p>
      <ul className="cards">
        <li><a className="card" href="/maps/customs"><strong>Карты</strong><span>POI и выходы</span></a></li>
        <li><a className="card" href="/items"><strong>Предметы</strong><span>цены и ценность</span></a></li>
        <li><a className="card" href="/quests"><strong>Квесты</strong><span>шаги и зоны</span></a></li>
        <li><a className="card" href="/boss"><strong>Боссы</strong><span>онлайн-репорты</span></a></li>
        <li><a className="card" href="/team"><strong>Команда</strong><span>шеринг маркеров</span></a></li>
      </ul>
    </section>
  );
}
