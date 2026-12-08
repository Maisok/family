import { Outlet, Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Layout() {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/values', label: 'Ценности' },
    { path: '/stories', label: 'Истории' },
    { path: '/tips', label: 'Советы' },
    { path: '/gallery', label: 'Галерея' },
    { path: '/articles', label: 'Статьи' },
    { path: '/faq', label: 'FAQ' },
    { path: '/about', label: 'О нас' },
    { path: '/contacts', label: 'Контакты' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-stone-50 via-amber-50 to-stone-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-amber-100">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                🕯️
              </div>
              <div>
                <div className="text-2xl font-bold bg-gradient-to-r from-amber-800 to-amber-600 bg-clip-text text-transparent">
                  Семейный Очаг
                </div>
                <div className="text-xs text-stone-500">Тепло поколений</div>
              </div>
            </Link>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex gap-1">
              {navLinks.map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      location.pathname === link.path
                        ? 'bg-amber-100 text-amber-900 font-semibold'
                        : 'text-stone-700 hover:bg-amber-50 hover:text-amber-800'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-amber-50"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </nav>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <ul className="lg:hidden mt-4 pb-4 space-y-1">
              {navLinks.map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-lg transition-all ${
                      location.pathname === link.path
                        ? 'bg-amber-100 text-amber-900 font-semibold'
                        : 'text-stone-700 hover:bg-amber-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-gradient-to-br from-stone-900 to-stone-800 text-stone-100 py-12 mt-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-amber-400">Семейный Очаг</h3>
              <p className="text-stone-300 text-sm leading-relaxed">
                Пространство, где мы делимся мудростью поколений и учимся заботиться друг о друге.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-amber-300">Разделы</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/values" className="hover:text-amber-400 transition">Ценности</Link></li>
                <li><Link to="/stories" className="hover:text-amber-400 transition">Истории семей</Link></li>
                <li><Link to="/tips" className="hover:text-amber-400 transition">Советы</Link></li>
                <li><Link to="/articles" className="hover:text-amber-400 transition">Статьи</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-amber-300">Полезное</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/gallery" className="hover:text-amber-400 transition">Галерея</Link></li>
                <li><Link to="/faq" className="hover:text-amber-400 transition">Вопросы и ответы</Link></li>
                <li><Link to="/about" className="hover:text-amber-400 transition">О проекте</Link></li>
                <li><Link to="/contacts" className="hover:text-amber-400 transition">Контакты</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-amber-300">Связаться</h4>
              <ul className="space-y-2 text-sm text-stone-300">
                <li>📧 hello@family-hearth.example</li>
                <li>📱 +7 (999) 999-99-99</li>
                <li>📍 Иркутск, Россия</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-700 pt-6 text-center text-sm text-stone-400">
            <p>© 2026 Семейный Очаг. Создано с любовью к близким ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  )
}