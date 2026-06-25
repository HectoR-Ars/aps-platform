import { NavLink } from 'react-router-dom'
import { ArrowRight, BarChart3, LineChart, ShieldCheck } from 'lucide-react'

const products = [
  {
    code: 'APS-01',
    icon: BarChart3,
    title: 'APS Valuation Engine',
    tagline: 'Автоматическая оценка стоимости объекта',
    desc: 'Система рассчитывает рыночную стоимость объекта на основе текущих предложений и сделок. Даёт первичный ориентир по цене до начала полной оценки.',
    features: [
      'Сравнение с 30–50 аналогами в радиусе 1 км',
      'Корректировки по ключевым параметрам',
      'Диапазон цены и уровень уверенности модели',
      'Оценка арендного yield',
    ],
    status: 'In Development',
    statusColor: 'text-[#566082]',
    dotColor: 'bg-[#566082]',
  },
  {
    code: 'APS-02',
    icon: ShieldCheck,
    title: 'APS Property Risk Report',
    tagline: 'Структурированный отчёт о рисках объекта',
    desc: 'Цифровой отчёт по результатам due diligence. Риски объекта сгруппированы по критичности, с конкретными ссылками на источники и рекомендацией по действиям.',
    features: [
      'Интеграция данных ЕГРН, ФССП, судов',
      'Risk scoring по категориям: правовой, технический, рыночный',
      'Сводная таблица рисков с оценкой критичности',
      'Рекомендация: входить / торговаться / отказаться',
    ],
    status: 'Flagship · Доступно',
    statusColor: 'text-[#748FFC]',
    dotColor: 'bg-[#3B5BDB]',
    featured: true,
  },
  {
    code: 'APS-03',
    icon: LineChart,
    title: 'APS Market Analytics',
    tagline: 'Аналитика рынка по районам Москвы',
    desc: 'Срез по конкретному району или сегменту рынка: динамика цен, объём предложения, средний cap rate, новые проекты в локации.',
    features: [
      'Динамика цен по сегментам за 12–24 мес.',
      'Средний cap rate и yield по аренде в локации',
      'Активность застройщиков и новые проекты',
      'Сравнение нескольких районов по инвест. потенциалу',
    ],
    status: 'Coming Soon',
    statusColor: 'text-[#566082]',
    dotColor: 'bg-[#566082]',
  },
]

const stackItems = [
  { label: 'Data Layer', text: 'ЕГРН, ФССП, арбитражные базы, ЦИАН / Авито / Домофонд' },
  { label: 'Analytics Engine', text: 'Сравнительная модель, корректировки, скоринг рисков' },
  { label: 'Output', text: 'PDF-отчёт или структурированный JSON для интеграции' },
  { label: 'API (roadmap)', text: 'Подключение к CRM агентств и корпоративным системам' },
]

export default function Solutions() {
  return (
    <div className="page-content pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12">
        <p className="sr mono-label mb-4">Платформа</p>
        <h1 className="sr sr-d1 font-display text-5xl lg:text-6xl text-white font-bold leading-tight mb-4">
          APS Platform
        </h1>
        <p className="sr sr-d2 text-[#566082] text-[16px] leading-relaxed max-w-xl">
          Набор цифровых инструментов для оценки стоимости, проверки рисков
          и аналитики рынка. Используется внутри как движок для наших услуг,
          а также доступен как отдельный продукт для агентств и девелоперов.
        </p>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 grid lg:grid-cols-3 gap-5">
        {products.map(({ code, icon: Icon, title, tagline, desc, features, status, statusColor, dotColor, featured }, i) => (
          <div
            key={code}
            className={`sr sr-d${i + 1} relative flex flex-col p-7 ${
              featured
                ? 'card-accent border-[rgba(59,91,219,0.3)]'
                : 'card-static border border-[rgba(59,91,219,0.12)]'
            }`}
          >
            {featured && (
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#3B5BDB] to-[#748FFC]" />
            )}
            <div className="flex items-start justify-between mb-6">
              <div className="border border-[rgba(59,91,219,0.25)] bg-[rgba(59,91,219,0.07)] p-3">
                <Icon size={18} className="text-[#748FFC]" />
              </div>
              <span className="font-mono text-[10px] text-[#566082] tracking-widest">{code}</span>
            </div>
            <h3 className="font-display text-xl text-white font-bold mb-1">{title}</h3>
            <p className="font-mono text-[11px] text-[#748FFC] mb-4 tracking-wide">{tagline}</p>
            <p className="text-[14px] text-[#566082] leading-relaxed mb-6 flex-1">{desc}</p>
            <ul className="space-y-2 mb-6">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[13px] text-[#566082]">
                  <span className="w-1 h-1 rounded-full bg-[#3B5BDB] shrink-0 mt-2" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="line-muted pt-5 flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
              <span className={`font-mono text-[11px] ${statusColor} tracking-wide`}>{status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div className="border-y border-[rgba(59,91,219,0.1)] bg-[rgba(59,91,219,0.02)] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="sr mono-label mb-10">Как это работает</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stackItems.map(({ label, text }, i) => (
              <div key={label} className={`sr sr-d${i + 1} relative`}>
                <span className="font-mono text-[#3B5BDB] text-[40px] font-medium opacity-15 absolute -top-3 -left-1 leading-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pt-6 accent-bar">
                  <p className="font-mono text-[11px] text-[#3B5BDB] mb-2 tracking-wide">{label}</p>
                  <p className="text-[14px] text-[#566082] leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* B2B CTA */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="sr grid lg:grid-cols-2 gap-8 items-center border border-[rgba(59,91,219,0.15)] bg-[#08091A] p-8 lg:p-12">
          <div>
            <p className="mono-label mb-4">Для агентств и девелоперов</p>
            <h2 className="font-display text-3xl lg:text-4xl text-white font-bold leading-tight mb-4">
              Подключите APS как внешний аналитический слой
            </h2>
            <p className="text-[14px] text-[#566082] leading-relaxed">
              APS Property Risk Report и Market Analytics доступны в формате
              white-label для агентств, которым нужна аналитическая поддержка
              без найма собственного аналитика. Обсудим формат интеграции.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <NavLink to="/contact" className="btn-primary">
              Обсудить подключение
              <ArrowRight size={14} />
            </NavLink>
            <p className="font-mono text-[11px] text-[#566082] lg:text-right">
              Отвечаем в течение рабочего дня
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
