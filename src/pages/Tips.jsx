import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Tips() {
  const [activeTab, setActiveTab] = useState('parents')

  const tabs = {
    parents: {
      title: 'Уважение к родителям',
      tips: [
        {
          title: 'Звоните регулярно',
          text: 'Даже короткий звонок раз в неделю покажет, что вы думаете о них.',
          icon: '📞'
        },
        {
          title: 'Слушайте их истории',
          text: 'Рассказы родителей — это живая история вашей семьи. Записывайте их.',
          icon: '👂'
        },
        {
          title: 'Просите совета',
          text: 'Родителям важно чувствовать, что их опыт ценен для вас.',
          icon: '💬'
        },
        {
          title: 'Помогайте с технологиями',
          text: 'Научите пользоваться смартфоном, видеозвонками, мессенджерами.',
          icon: '📱'
        },
      ]
    },
    elders: {
      title: 'Забота о старших',
      tips: [
        {
          title: 'Помогайте с покупками',
          text: 'Предложите сходить в магазин или закажите доставку на дом.',
          icon: '🛒'
        },
        {
          title: 'Навестите лично',
          text: 'Живое общение важнее любых подарков. Приезжайте хотя бы раз в месяц.',
          icon: '🏠'
        },
        {
          title: 'Следите за здоровьем',
          text: 'Помогайте записываться к врачам, покупайте лекарства.',
          icon: '💊'
        },
        {
          title: 'Создайте комфорт',
          text: 'Помогите обустроить быт: установите поручни, улучшите освещение.',
          icon: '🛋️'
        },
      ]
    },
    children: {
      title: 'Внимание к младшим',
      tips: [
        {
          title: 'Будьте примером',
          text: 'Дети учатся не словам, а вашим поступкам. Покажите уважение к старшим.',
          icon: '🌟'
        },
        {
          title: 'Слушайте их',
          text: 'Интересуйтесь их жизнью, друзьями, увлечениями без осуждения.',
          icon: '👂'
        },
        {
          title: 'Проводите время вместе',
          text: 'Настольные игры, прогулки, совместные проекты создают близость.',
          icon: '🎲'
        },
        {
          title: 'Поддерживайте их мечты',
          text: 'Даже если идеи кажутся наивными, поощряйте стремление к лучшему.',
          icon: '🚀'
        },
      ]
    },
    family: {
      title: 'Крепкая семья',
      tips: [
        {
          title: 'Создайте традиции',
          text: 'Совместные ужины, праздники, поездки — это скрепляет семью.',
          icon: '🎉'
        },
        {
          title: 'Решайте конфликты мирно',
          text: 'Говорите о проблемах спокойно, слушайте друг друга.',
          icon: '🤝'
        },
        {
          title: 'Благодарите друг друга',
          text: 'Простое "спасибо" за мелочи создает атмосферу признательности.',
          icon: '🙏'
        },
        {
          title: 'Поддерживайте связи',
          text: 'Созвон с дальними родственниками, семейный чат — всё это важно.',
          icon: '📱'
        },
      ]
    },
  }

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-stone-900">Полезные советы</h1>
        <p className="text-xl text-stone-600 max-w-2xl mx-auto">
          Практические рекомендации для гармоничных семейных отношений
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {Object.entries(tabs).map(([key, tab]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === key
                ? 'bg-amber-800 text-white shadow-lg scale-105'
                : 'bg-white text-stone-700 hover:bg-amber-50 border border-stone-200'
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {/* Tips Content */}
      <div className="grid md:grid-cols-2 gap-6">
        {tabs[activeTab].tips.map((tip, i) => (
          <div
            key={i}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-stone-100"
          >
            <div className="flex items-start gap-4">
              <div className="text-5xl flex-shrink-0">{tip.icon}</div>
              <div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">{tip.title}</h3>
                <p className="text-stone-600 leading-relaxed">{tip.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Related Links */}
      <div className="mt-12 bg-gradient-to-r from-amber-100 to-stone-100 rounded-3xl p-10 shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center text-stone-900">
          Узнайте больше
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            to="/values"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all text-center hover:-translate-y-1"
          >
            <div className="text-3xl mb-2">📚</div>
            <div className="font-semibold text-stone-900">Наши ценности</div>
            <div className="text-sm text-stone-600 mt-1">Подробнее о принципах</div>
          </Link>
          <Link
            to="/stories"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all text-center hover:-translate-y-1"
          >
            <div className="text-3xl mb-2">📖</div>
            <div className="font-semibold text-stone-900">Истории семей</div>
            <div className="text-sm text-stone-600 mt-1">Реальный опыт</div>
          </Link>
          <Link
            to="/faq"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all text-center hover:-translate-y-1"
          >
            <div className="text-3xl mb-2">❓</div>
            <div className="font-semibold text-stone-900">Вопросы и ответы</div>
            <div className="text-sm text-stone-600 mt-1">Частые вопросы</div>
          </Link>
        </div>
      </div>
    </div>
  )
}