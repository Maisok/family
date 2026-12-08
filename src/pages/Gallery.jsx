import { useState } from 'react'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'Все' },
    { id: 'traditions', label: 'Традиции' },
    { id: 'celebrations', label: 'Праздники' },
    { id: 'everyday', label: 'Будни' },
    { id: 'generations', label: 'Поколения' },
  ]

  const images = [
    { id: 1, category: 'traditions', title: 'Семейный ужин', emoji: '🍽️' },
    { id: 2, category: 'celebrations', title: 'День рождения бабушки', emoji: '🎂' },
    { id: 3, category: 'everyday', title: 'Прогулка в парке', emoji: '🌳' },
    { id: 4, category: 'generations', title: 'Три поколения', emoji: '👨‍👩‍👧‍👦' },
    { id: 5, category: 'traditions', title: 'Совместная выпечка', emoji: '🥧' },
    { id: 6, category: 'celebrations', title: 'Новый год вместе', emoji: '🎄' },
    { id: 7, category: 'everyday', title: 'Чтение сказки', emoji: '📚' },
    { id: 8, category: 'generations', title: 'Дедушкины истории', emoji: '👴' },
    { id: 9, category: 'traditions', title: 'Семейные фото', emoji: '📸' },
    { id: 10, category: 'celebrations', title: 'Юбилей свадьбы', emoji: '💍' },
    { id: 11, category: 'everyday', title: 'Садоводство вместе', emoji: '🌻' },
    { id: 12, category: 'generations', title: 'Передача мудрости', emoji: '🤝' },
  ]

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory)

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-stone-900">Галерея</h1>
        <p className="text-xl text-stone-600 max-w-2xl mx-auto">
          Моменты семейного счастья и тепла
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 mb-8 justify-center">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              selectedCategory === cat.id
                ? 'bg-amber-800 text-white shadow-lg'
                : 'bg-white text-stone-700 hover:bg-amber-50 border border-stone-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredImages.map(image => (
          <div
            key={image.id}
            className="group relative aspect-square bg-gradient-to-br from-amber-200 to-amber-400 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer"
          >
            <div className="absolute inset-0 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform">
              {image.emoji}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <div>
                <h3 className="text-white font-bold text-lg">{image.title}</h3>
                <p className="text-amber-200 text-sm capitalize">{categories.find(c => c.id === image.category)?.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Section */}
      <div className="mt-12 bg-white rounded-3xl p-10 shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center text-stone-900">
          О галерее
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-4xl mb-3">📸</div>
            <h3 className="font-bold text-lg mb-2 text-stone-900">Сохраняйте моменты</h3>
            <p className="text-stone-600 text-sm">
              Фотографии помогают сохранить теплые воспоминания на долгие годы
            </p>
          </div>
          <div>
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="font-bold text-lg mb-2 text-stone-900">Делитесь радостью</h3>
            <p className="text-stone-600 text-sm">
              Ваши семейные фото могут вдохновить другие семьи
            </p>
          </div>
          <div>
            <div className="text-4xl mb-3">💝</div>
            <h3 className="font-bold text-lg mb-2 text-stone-900">Создавайте традиции</h3>
            <p className="text-stone-600 text-sm">
              Регулярные семейные фото становятся珍贵ными традициями
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}