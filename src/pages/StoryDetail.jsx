import { useParams, Link, useNavigate } from 'react-router-dom'
import { storiesData } from './Stories'

export default function StoryDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const story = storiesData.find(s => s.id === parseInt(id))

  if (!story) {
    return (
      <div className="text-center py-20">
        <div className="text-7xl mb-6">🔍</div>
        <h1 className="text-3xl font-bold text-stone-900 mb-4">История не найдена</h1>
        <p className="text-stone-600 mb-8">Возможно, она была удалена или перемещена</p>
        <Link
          to="/stories"
          className="inline-block px-6 py-3 bg-amber-800 text-white rounded-xl font-semibold hover:bg-amber-900 transition-all"
        >
          Вернуться к историям
        </Link>
      </div>
    )
  }

  // Похожие истории (той же категории, но не текущая)
  const relatedStories = storiesData
    .filter(s => s.category === story.category && s.id !== story.id)
    .slice(0, 3)

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-amber-700 hover:text-amber-900 font-semibold mb-6 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Назад к историям
      </button>

      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-200 to-amber-400 rounded-3xl overflow-hidden shadow-2xl mb-8">
        <div className="h-64 flex items-center justify-center text-9xl">
          {story.emoji}
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span className="px-4 py-1.5 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold">
          {story.category}
        </span>
        <span className="text-stone-500 text-sm">⏱ {story.readTime}</span>
        <span className="text-stone-500 text-sm">✍️ {story.author}</span>
      </div>

      {/* Title */}
      <h1 className="text-5xl font-bold text-stone-900 mb-8 leading-tight">
        {story.title}
      </h1>

      {/* Content */}
      <article className="bg-white rounded-3xl p-10 shadow-lg mb-8">
        <div className="prose prose-lg max-w-none">
          {story.content.split('\n\n').map((paragraph, i) => (
            <p key={i} className="text-stone-700 leading-relaxed mb-6 text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-10 pt-8 border-t border-stone-200">
          <div className="flex flex-wrap gap-2">
            {story.tags.map((tag, i) => (
              <span
                key={i}
                className="px-4 py-1.5 bg-stone-100 text-stone-700 rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Share & Actions */}
      <div className="bg-gradient-to-r from-amber-100 to-stone-100 rounded-2xl p-6 mb-12 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-stone-900 mb-1">Понравилась история?</h3>
          <p className="text-stone-600 text-sm">Поделитесь ею с друзьями и близкими</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white rounded-xl font-semibold text-stone-700 hover:bg-amber-50 transition-all shadow border border-stone-200">
            ❤️ Нравится
          </button>
          <button className="px-5 py-2.5 bg-amber-800 text-white rounded-xl font-semibold hover:bg-amber-900 transition-all shadow">
            📤 Поделиться
          </button>
        </div>
      </div>

      {/* Related Stories */}
      {relatedStories.length > 0 && (
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-stone-900 mb-6">
            Похожие истории
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedStories.map(related => (
              <Link
                key={related.id}
                to={`/stories/${related.id}`}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 overflow-hidden border border-stone-100"
              >
                <div className="h-32 bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center text-5xl">
                  {related.emoji}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-stone-900 group-hover:text-amber-800 transition-colors mb-2">
                    {related.title}
                  </h3>
                  <p className="text-stone-600 text-sm line-clamp-2">{related.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Navigation */}
      <div className="flex flex-wrap gap-4 justify-between">
        {parseInt(id) > 1 && (
          <Link
            to={`/stories/${parseInt(id) - 1}`}
            className="flex items-center gap-2 px-6 py-3 bg-white rounded-xl shadow hover:shadow-lg transition-all text-stone-700 hover:text-amber-800"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Предыдущая история
          </Link>
        )}
        {parseInt(id) < storiesData.length && (
          <Link
            to={`/stories/${parseInt(id) + 1}`}
            className="flex items-center gap-2 px-6 py-3 bg-white rounded-xl shadow hover:shadow-lg transition-all text-stone-700 hover:text-amber-800 ml-auto"
          >
            Следующая история
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        )}
      </div>
    </div>
  )
}