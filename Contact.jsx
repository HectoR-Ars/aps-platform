import { useState } from 'react'
import { ArrowRight, Mail, MapPin } from 'lucide-react'

const goals = [
  'Due diligence объекта',
  'Оценка стоимости (valuation)',
  'Инвестиционная аналитика',
  'Сопровождение сделки',
  'Подключение APS для агентства',
  'Другой вопрос',
]

const propertyTypes = [
  'Квартира',
  'Апартаменты',
  'Коммерческая недвижимость',
  'Загородный объект',
  'Портфель объектов',
  'Район / проект (аналитика)',
]

const faq = [
  {
    q: 'Сколько стоит due diligence?',
    a: 'От 9 000 ₽ за стандартный объект. Цена зависит от типа и сложности объекта. Уточняем после получения адреса.',
  },
  {
    q: 'Как быстро получу отчёт?',
    a: 'Due diligence — 3–5 рабочих дней. Valuation — 2–3 дня. Инвестиционная аналитика — 4–6 дней. Срок фиксируем при подтверждении заказа.',
  },
  {
    q: 'Работаете только с Москвой?',
    a: 'Основной фокус — Москва и Подмосковье. Международные запросы рассматриваем индивидуально.',
  },
  {
    q: 'Есть ли скидки для агентств?',
    a: 'Да, для регулярных партнёров действуют особые условия. Обсудим при первом контакте.',
  },
]

export default function Contact() {
  const [form, setForm]       = useState({ address: '', type: '', goal: '', contact: '', comment: '' })
  const [status, setStatus]   = useState('idle') // idle | loading | done | error
  const [faqOpen, setFaqOpen] = useState(null)

  const handle = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const submit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('done'), 1200)
  }

  return (
    <div className="page-content pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12">
        <p className="sr mono-label mb-4">Контакты</p>
        <h1 className="sr sr-d1 font-display text-5xl lg:text-6xl text-white font-bold leading-tight mb-4">
          Напишите нам
        </h1>
        <p className="sr sr-d2 text-[#566082] text-[16px] leading-relaxed max-w-lg">
          Опишите объект или задачу — ответим в течение рабочего дня
          с конкретным предложением и стоимостью.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 grid lg:grid-cols-[320px_1fr] gap-8">

        {/* ── Info sidebar ── */}
        <div className="sr space-y-6">
          <div className="card-static p-6 space-y-5">
            <p className="mono-label">Реквизиты</p>
            <div className="flex items-start gap-3">
              <MapPin size={15} className="text-[#3B5BDB] shrink-0 mt-0.5" />
              <div>
                <p className="text-[13px] text-[#E2E8F5]">Москва</p>
                <p className="text-[12px] text-[#566082]">Пресненская набережная, 1</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={15} className="text-[#3B5BDB] shrink-0 mt-0.5" />
              <div>
                <a
                  href="mailto:info@arselgov-partners.ru"
                  className="text-[13px] text-[#748FFC] hover:text-white transition-colors"
                >
                  info@arselgov-partners.ru
                </a>
                <p className="text-[12px] text-[#566082]">Отвечаем в рабочий день</p>
              </div>
            </div>
          </div>

          <div className="card-static p-6">
            <p className="mono-label mb-4">Услуги и стоимость</p>
            <div className="space-y-3">
              {[
                { label: 'Due Diligence',           price: 'от 9 000 ₽' },
                { label: 'Valuation',               price: 'от 5 000 ₽' },
                { label: 'Инвест. аналитика',       price: 'от 15 000 ₽' },
                { label: 'Сопровождение сделки',    price: 'индивидуально' },
              ].map(({ label, price }) => (
                <div key={label} className="flex justify-between items-center text-[13px] border-b border-[rgba(59,91,219,0.08)] pb-2 last:border-none last:pb-0">
                  <span className="text-[#566082]">{label}</span>
                  <span className="font-mono text-[#748FFC] text-[12px]">{price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-static p-6">
            <p className="mono-label mb-3">Сроки</p>
            <div className="space-y-2 text-[13px]">
              {[
                { label: 'Due Diligence', val: '3–5 дней' },
                { label: 'Valuation',     val: '2–3 дня' },
                { label: 'Инвест. аналитика', val: '4–6 дней' },
              ].map(({ label, val }) => (
                <div key={label} className="flex justify-between">
                  <span className="text-[#566082]">{label}</span>
                  <span className="font-mono text-[#E2E8F5] text-[12px]">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Form ── */}
        <div className="sr sr-d2 card-static p-8 lg:p-10">
          {status === 'done' ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-12 h-12 border border-[rgba(59,91,219,0.4)] flex items-center justify-center mb-6">
                <span className="font-mono text-[#748FFC] text-lg">✓</span>
              </div>
              <h3 className="font-display text-2xl text-white font-bold mb-3">Заявка принята</h3>
              <p className="text-[14px] text-[#566082] leading-relaxed max-w-xs">
                Мы свяжемся с вами в течение рабочего дня для уточнения деталей и стоимости.
              </p>
              <p className="font-mono text-[11px] text-[#3B5BDB] mt-6">info@arselgov-partners.ru</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block mono-label mb-2">Тип объекта</label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handle}
                    className="inp w-full px-4 py-3 text-[14px]"
                  >
                    <option value="" disabled>Выберите тип</option>
                    {propertyTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block mono-label mb-2">Цель обращения</label>
                  <select
                    name="goal"
                    value={form.goal}
                    onChange={handle}
                    className="inp w-full px-4 py-3 text-[14px]"
                  >
                    <option value="" disabled>Выберите услугу</option>
                    {goals.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block mono-label mb-2">
                  Адрес объекта или описание задачи
                </label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handle}
                  placeholder="Например: Остоженка, 12 — квартира, 74 м²"
                  className="inp w-full px-4 py-3 text-[14px]"
                />
              </div>

              <div>
                <label className="block mono-label mb-2">
                  Телефон, email или Telegram
                  <span className="text-[#3B5BDB] ml-1">*</span>
                </label>
                <input
                  name="contact"
                  value={form.contact}
                  onChange={handle}
                  required
                  placeholder="+7 900 000 00 00 или @username"
                  className="inp w-full px-4 py-3 text-[14px]"
                />
              </div>

              <div>
                <label className="block mono-label mb-2">
                  Дополнительный контекст <span className="text-[#566082] font-normal normal-case tracking-normal" style={{fontFamily:'inherit',fontSize:'11px'}}>(необязательно)</span>
                </label>
                <textarea
                  name="comment"
                  value={form.comment}
                  onChange={handle}
                  rows={3}
                  placeholder="Бюджет, срочность, что уже известно об объекте..."
                  className="inp w-full px-4 py-3 text-[14px] resize-none"
                />
              </div>

              {/* Preview */}
              {(form.type || form.goal) && (
                <div className="border border-[rgba(59,91,219,0.2)] bg-[rgba(59,91,219,0.04)] px-4 py-3">
                  <p className="font-mono text-[10px] text-[#566082] mb-1 tracking-wide">SCOPE</p>
                  <p className="text-[13px] text-[#E2E8F5]">
                    {[form.goal, form.type].filter(Boolean).join(' — ')}
                    {form.address ? ` · ${form.address}` : ''}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading' || !form.contact}
                className="btn-primary w-full justify-center py-3.5 disabled:opacity-50"
              >
                {status === 'loading' ? 'Отправляем...' : 'Отправить заявку'}
                {status !== 'loading' && <ArrowRight size={15} />}
              </button>

              <p className="font-mono text-[11px] text-[#566082] text-center">
                Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
              </p>
            </form>
          )}
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t border-[rgba(59,91,219,0.1)] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="sr mono-label mb-8">Частые вопросы</p>
          <div className="max-w-2xl space-y-2">
            {faq.map(({ q, a }, i) => (
              <div key={q} className={`sr sr-d${i + 1} border border-[rgba(59,91,219,0.12)] bg-[#08091A]`}>
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full text-left px-6 py-4 flex items-center justify-between gap-4"
                >
                  <span className="text-[14px] text-[#E2E8F5] font-medium">{q}</span>
                  <span className={`font-mono text-[#3B5BDB] text-lg shrink-0 transition-transform ${faqOpen === i ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                {faqOpen === i && (
                  <div className="px-6 pb-4 border-t border-[rgba(59,91,219,0.08)]">
                    <p className="text-[14px] text-[#566082] leading-relaxed pt-4">{a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
