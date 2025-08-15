import './globals.css';
export const metadata = { title: 'EFT Mega', description: 'Maps, quests, items, realtime bosses' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script dangerouslySetInnerHTML={{__html:`if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'));}`}} />
      </head>
      <body>
        <header className="nav">
          <div className="brand">EFT Mega</div>
          <nav>
            <a href="/">Дэшборд</a>
            <a href="/maps/customs">Карты</a>
            <a href="/items">Предметы</a>
            <a href="/quests">Квесты</a>
            <a href="/boss">Боссы</a>
            <a href="/team">Команда</a>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
