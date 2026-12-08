import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-stone-900">О проекте</h1>
        <p className="text-xl text-stone-600 max-w-2xl mx-auto">
          Узнайте больше о нашей миссии и команде
        </p>
      </div>

      {/* Mission */}
      <div className="bg-white rounded-3xl p-10 shadow-lg mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="text-6xl">🎯</div>
          <h2 className="text-3xl font-bold text-stone-900">Наша миссия</h2>
        </div>
        <p className="text-lg text-stone-700 leading-relaxed mb-4">
          «Семейный Очаг» — это пространство, где мы собираем и делимся мудростью поколений. 
          Мы верим, что крепкая семья — основа счастливого общества.
        </p>
        <p className="text-lg text-stone-700 leading-relaxed">
          Наша цель — помочь людям строить гармоничные отношения с родителями, детьми, 
          бабушками и дедушками. Мы собираем истории, советы и практические рекомендации, 
          которые проверены временем.
        </p>
      </div>

      {/* Values */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl p-8 shadow-lg">
          <div className="text-5xl mb-4">💡</div>
          <h3 className="text-2xl font-bold mb-3 text-stone-900">Что мы делаем</h3>
          <ul className="space-y-2 text-stone-700">
            <li className="flex items-start gap-2">
              <span className="text-amber-700">✓</span>
              <span>Собираем семейные истории</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-700">✓</span>
              <span>Публикуем полезные советы</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-700">✓</span>
              <span>Создаем сообщество единомышленников</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-700">✓</span>
              <span>Поддерживаем связь поколений</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-stone-100 to-stone-200 rounded-2xl p-8 shadow-lg">
          <div className="text-5xl mb-4">🌟</div>
          <h3 className="text-2xl font-bold mb-3 text-stone-900">Наши принципы</h3>
          <ul className="space-y-2 text-stone-700">
            <li className="flex items-start gap-2">
              <span className="text-amber-700">•</span>
              <span>Уважение к каждому поколению</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-700">•</span>
              <span>Искренность и открытость</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-700">•</span>
              <span>Практическая польза</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-700">•</span>
              <span>Поддержка без осуждения</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Team */}
      <div className="bg-white rounded-3xl p-10 shadow-lg mb-8">
        <h2 className="text-3xl font-bold mb-8 text-center text-stone-900">Наша команда</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Анна Иванова', role: 'Основатель', emoji: '👩‍💼', desc: 'Психолог, мама троих детей' },
            { name: 'Михаил Петров', role: 'Редактор', emoji: '👨‍💻', desc: 'Журналист, автор семейных блогов' },
            { name: 'Елена Смирнова', role: 'Координатор', emoji: '👩‍🏫', desc: 'Педагог, волонтер' },
          ].map((member, i) => (
            <div key={i} className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-amber-200 to-amber-400 rounded-full flex items-center justify-center text-5xl shadow-lg">
                {member.emoji}
              </div>
              <h3 className="font-bold text-xl text-stone-900 mb-1">{member.name}</h3>
              <p className="text-amber-700 font-semibold mb-2">{member.role}</p>
              <p className="text-stone-600 text-sm">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-amber-100 to-stone-100 rounded-3xl p-10 text-center shadow-lg">
        <h2 className="text-3xl font-bold mb-4 text-stone-900">
          Присоединяйтесь к нам!
        </h2>
        <p className="text-lg text-stone-700 mb-6">
          Вместе мы можем сделать семьи крепче и счастливее
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/contacts"
            className="px-8 py-4 bg-amber-800 text-white rounded-xl font-semibold hover:bg-amber-900 transition-all shadow-lg"
          >
            Связаться с нами
          </Link>
          <Link
            to="/stories"
            className="px-8 py-4 bg-white text-amber-800 rounded-xl font-semibold hover:bg-amber-50 transition-all shadow-lg border-2 border-amber-200"
          >
            Читать истории
          </Link>
        </div>
      </div>
    </div>
  )
}