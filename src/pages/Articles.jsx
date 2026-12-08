export default function Articles() {
  const articles = [
    { title: 'Как говорить с родителями, чтобы они слышали', date: '05.12.2026' },
    { title: '5 традиций, которые укрепят вашу семью', date: '28.11.2026' },
    { title: 'Помощь пожилым: с чего начать?', date: '20.11.2026' },
    { title: 'Воспитание без крика: реальные советы', date: '10.11.2026' },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-center">Полезные статьи</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {articles.map((a, i) => (
          <article key={i} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition cursor-pointer">
            <p className="text-sm text-warm-500 mb-2">{a.date}</p>
            <h2 className="text-xl font-bold text-warm-900">{a.title}</h2>
          </article>
        ))}
      </div>
    </div>
  )
}