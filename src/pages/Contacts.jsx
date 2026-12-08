export default function Contacts() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">Связаться с нами</h1>
      <div className="bg-white p-8 rounded-xl shadow-md">
        <p className="text-lg mb-6">
          Хотите поделиться историей, задать вопрос или предложить идею? 
          Мы всегда рады общению!
        </p>
        <div className="space-y-4">
          <p>📧 <strong>Email:</strong> hello@family-hearth.example</p>
          <p>📱 <strong>Телефон:</strong> +7 (999) 999-99-99</p>
          <p>📍 <strong>Адрес:</strong> г. Иркутск, ул. Семейная, 1</p>
        </div>
      </div>
    </div>
  )
}