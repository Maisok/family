import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Как наладить отношения с родителями, если мы давно не общались?',
      answer: 'Начните с малого — позвоните или напишите сообщение. Не ждите идеального момента. Будьте искренними, признайте, что давно не общались, и выразите желание возобновить контакт. Маленькие шаги важнее grand gestures.'
    },
    {
      question: 'Что делать, если пожилые родственники отказываются от помощи?',
      answer: 'Уважайте их желание быть самостоятельными. Предложите помощь ненавязчиво: "Я всё равно буду в том районе, могу заехать". Покажите, что вам важно проводить время вместе, а не просто "обслуживать" их.'
    },
    {
      question: 'Как объяснить детям важность уважения к старшим?',
      answer: 'Лучший способ — личный пример. Дети копируют ваше поведение. Показывайте уважение к бабушкам и дедушкам в словах и действиях. Рассказывайте истории о старших членах семьи, их мудрости и опыте.'
    },
    {
      question: 'Как организовать семейный праздник, если все живут в разных городах?',
      answer: 'Планируйте заранее, выберите дату, удобную большинству. Используйте видеозвонки для тех, кто не может приехать. Создайте семейный чат для координации. Главное — не масштаб, а желание быть вместе.'
    },
    {
      question: 'Что делать, если в семье есть конфликты между поколениями?',
      answer: 'Конфликты — это нормально. Важно учиться говорить о них спокойно. Слушайте другую сторону, пытайтесь понять их точку зрения. Иногда нужен посредник — семейный психолог или уважаемый родственник.'
    },
    {
      question: 'Как сохранить семейные традиции в современном мире?',
      answer: 'Адаптируйте традиции к современности. Если нет возможности собираться каждую неделю, делайте это раз в месяц, но качественно. Создавайте новые традиции, которые подходят вашему образу жизни. Главное — регулярность и искренность.'
    },
    {
      question: 'С чего начать заботу о пожилых родителях?',
      answer: 'С внимания и разговора. Спросите, что для них важно, какие трудности они испытывают. Помогите с технологиями — настройте смартфон, видеозвонки. Предложите конкретную помощь: покупки, визиты к врачу, ремонт.'
    },
    {
      question: 'Как научить детей заботиться о младших братьях и сестрах?',
      answer: 'Вовлекайте старших детей в уход за младшими посильно их возрасту. Хвалите за помощь, показывайте, как это важно. Не заставляйте, а вдохновляйте. Создавайте ситуации, где они могут почувствовать себя "взрослыми" и ответственными.'
    },
  ]

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-stone-900">Вопросы и ответы</h1>
        <p className="text-xl text-stone-600 max-w-2xl mx-auto">
          Ответы на частые вопросы о семейных отношениях
        </p>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-stone-100"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-amber-50 transition-colors"
            >
              <h3 className="text-xl font-semibold text-stone-900 pr-4">
                {faq.question}
              </h3>
              <svg
                className={`w-6 h-6 text-amber-700 flex-shrink-0 transition-transform ${
                  openIndex === i ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === i && (
              <div className="px-8 pb-6">
                <p className="text-stone-600 leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Additional Help */}
      <div className="mt-12 bg-gradient-to-r from-amber-100 to-stone-100 rounded-3xl p-10 text-center shadow-lg">
        <h2 className="text-3xl font-bold mb-4 text-stone-900">
          Не нашли ответ?
        </h2>
        <p className="text-lg text-stone-700 mb-6">
          Свяжитесь с нами, и мы постараемся помочь
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/contacts"
            className="px-8 py-4 bg-amber-800 text-white rounded-xl font-semibold hover:bg-amber-900 transition-all shadow-lg"
          >
            Задать вопрос
          </Link>
          <Link
            to="/tips"
            className="px-8 py-4 bg-white text-amber-800 rounded-xl font-semibold hover:bg-amber-50 transition-all shadow-lg border-2 border-amber-200"
          >
            Полезные советы
          </Link>
        </div>
      </div>
    </div>
  )
}