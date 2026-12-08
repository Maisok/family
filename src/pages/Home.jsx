import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-600 via-amber-700 to-stone-800 text-white py-20 px-8 mb-12 shadow-2xl">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6 leading-tight">
            Крепкая семья — <br />
            <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
              основа счастливой жизни
            </span>
          </h1>
          <p className="text-xl mb-10 text-amber-100 leading-relaxed max-w-2xl mx-auto">
            Уважение к родителям, забота о старших и младших — ценности, которые связывают поколения и делают нас сильнее вместе.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              to="/values"
              className="px-8 py-4 bg-white text-amber-800 rounded-xl font-semibold hover:bg-amber-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Узнать о ценностях
            </Link>
            <Link 
              to="/stories"
              className="px-8 py-4 bg-amber-800/30 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-amber-800/50 transition-all border border-white/30"
            >
              Читать истории
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid md:grid-cols-4 gap-6 mb-12">
        {[
          { number: '150+', label: 'Семейных историй', icon: '👨‍👩‍👧‍👦' },
          { number: '50+', label: 'Полезных советов', icon: '💡' },
          { number: '1000+', label: 'Читателей', icon: '📚' },
          { number: '10', label: 'Лет мудрости', icon: '🌳' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-center">
            <div className="text-4xl mb-2">{stat.icon}</div>
            <div className="text-3xl font-bold text-amber-800 mb-1">{stat.number}</div>
            <div className="text-stone-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Values Cards */}
      <section className="mb-12">
        <h2 className="text-4xl font-bold text-center mb-10 text-stone-900">
          Наши главные ценности
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { 
              icon: '❤️', 
              title: 'Любовь и тепло', 
              text: 'Тепло и поддержка в каждом дне — фундамент крепкой семьи',
              link: '/values'
            },
            { 
              icon: '🤝', 
              title: 'Уважение', 
              text: 'К мудрости старших и искренности младших — основа взаимопонимания',
              link: '/values'
            },
            { 
              icon: '🌳', 
              title: 'Забота', 
              text: 'О тех, кто рядом — от мала до велика, в радости и в трудностях',
              link: '/values'
            },
          ].map((item, i) => (
            <Link
              key={i}
              to={item.link}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-stone-100"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-stone-900 group-hover:text-amber-800 transition-colors">
                {item.title}
              </h3>
              <p className="text-stone-600 leading-relaxed mb-4">{item.text}</p>
              <span className="text-amber-700 font-semibold group-hover:text-amber-900 transition-colors">
                Подробнее →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Content */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-bold text-stone-900">Популярное</h2>
          <Link to="/articles" className="text-amber-700 hover:text-amber-900 font-semibold transition-colors">
            Все статьи →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: 'Как говорить с родителями, чтобы они слышали', category: 'Общение', date: '05.12.2026', readTime: '5 мин' },
            { title: '5 традиций, которые укрепят вашу семью', category: 'Традиции', date: '28.11.2026', readTime: '7 мин' },
            { title: 'Помощь пожилым: с чего начать?', category: 'Забота', date: '20.11.2026', readTime: '6 мин' },
            { title: 'Воспитание без крика: реальные советы', category: 'Воспитание', date: '10.11.2026', readTime: '8 мин' },
          ].map((article, i) => (
            <Link
              key={i}
              to="/articles"
              className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 border border-stone-100"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold">
                  {article.category}
                </span>
                <span className="text-stone-500 text-sm">{article.date}</span>
                <span className="text-stone-400 text-sm">• {article.readTime}</span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-800 transition-colors mb-2">
                {article.title}
              </h3>
              <span className="text-amber-700 font-semibold text-sm group-hover:text-amber-900 transition-colors">
                Читать статью →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-100 to-stone-100 rounded-3xl p-12 text-center shadow-lg">
        <h2 className="text-3xl font-bold mb-4 text-stone-900">
          Хотите поделиться своей историей?
        </h2>
        <p className="text-lg text-stone-700 mb-8 max-w-2xl mx-auto">
          Мы всегда рады услышать о вашем семейном опыте, традициях и мудрости поколений.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link 
            to="/contacts"
            className="px-8 py-4 bg-amber-800 text-white rounded-xl font-semibold hover:bg-amber-900 transition-all shadow-lg hover:shadow-xl"
          >
            Связаться с нами
          </Link>
          <Link 
            to="/about"
            className="px-8 py-4 bg-white text-amber-800 rounded-xl font-semibold hover:bg-amber-50 transition-all shadow-lg border-2 border-amber-200"
          >
            О проекте
          </Link>
        </div>
      </section>
    </div>
  )
}