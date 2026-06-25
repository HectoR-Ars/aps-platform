import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  FileSearch,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'

const marqueeItems = [
  'Due Diligence', 'Valuation', 'Risk Report', 'ЕГРН · ФССП · Суды',
  'Cap Rate', 'IRR', 'Инвестиционная аналитика', 'Москва',
  'APS Platform', 'Deal Support', 'Рыночная оценка',
]

function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems]
  return (
    <div className="border-y border-[rgba(59,91,219,0.1)] py-3 overflow-hidden bg-[rgba(59,91,219,0.02)]">
      <div className="marquee-wrap">
        <div className="marquee-track items-center gap-8">
          {doubled.map((item, i) => (
            <span key={i} className="flex items-center gap-8 shrink-0">
              <span className="font-mono text-[11px] text-[#566082] tracking-widest uppercase">{item}</span>
              <span className="w-1 h-1 rounded-full bg-[#3B5BDB] opacity-40" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const services = [
  {
    icon: FileSearch,
    label: '01 / Due Diligence',
    title: 'Проверка объекта',
    desc: 'Юридическая история, обременения, ФССП, суды, перепланировки. Отчёт за 3–5 рабочих дней.',
    price: 'от 9 000 ₽',
    to: '/services#due-diligence',
  },
  {
    icon: BarChart3,
    label: '02 / Valuation',
    title: 'Оценка стоимости',
    desc: 'Сравнительный и доходный подход. Диапазон цены, прогноз на 6–12 мес., арендный потенциал.',
    price: 'от 5 000 ₽',
    to: '/services#valuation',
  },
  {
    icon: TrendingUp,
    label: '03 / Investment Analytics',
    title: 'Инвестиционная аналитика',
    desc: 'Cap rate, IRR, анализ локации. Сравнение объектов и выбор оптимальной точки входа.',
    price: 'от 15 000 ₽',
    to: '/services#investment',
  },
  {
    icon: ShieldCheck,
    label: '04 / Deal Support',
    title: 'Сопровождение сделки',
    desc: 'Полный цикл: от due diligence до регистрации права. Контроль документов и платежей.',
    price: 'индивидуально',
    to: '/services#deal-support',
  },
]

const reasons = [
  {
    num: '01',
    title: 'Данные, а не мнение',
    text: 'Каждый вывод строим на ЕГРН, ФССП, базах судов и реальных сделках — не на интуиции брокера.',
  },
  {
    num: '02',
    title: 'Конкретные сроки',
    text: 'Due diligence — 3–5 рабочих дней. Оценка стоимости — 2–3 дня. Без «в ближайшее время».',
  },
  {
    num: '03',
    title: 'Отчёт, который читается',
    text: 'Структурированный документ с выводами и рекомендацией. Без юридического и оценочного жаргона.',
  },
]

export default function Home() {
  const [cursor, setCursor] = useState(true)
  useEffect(() => {
    const t = setInterval(() => setCursor((v) => !v), 550)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="page-content">
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 hero-glow pointer-events-none" />

        {/* Decorative ring */}
        <div className="spin-ring absolute right-[5%] top-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none hidden xl:block opacity-[0.06]">
          <svg viewBox="0 0 256 256" fill="none">
            <circle cx="128" cy="128" r="120" stroke="#3B5BDB" strokeWidth="0.7" />
            <circle cx="128" cy="128" r="90"  stroke="#3B5BDB" strokeWidth="0.4" strokeDasharray="2 6" />
            <circle cx="128" cy="128" r="60"  stroke="#3B5BDB" strokeWidth="0.7" />
          </svg>
        </div>

        {/* Coordinate label */}
        <div className="absolute top-24 right-6 lg:right-10 font-mono text-[10px] text-[#566082] tracking-widest hidden sm:block h-enter-5">
          55.7558°N · 37.6173°E
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="max-w-5xl">
            {/* Tag */}
            <div className="h-enter-1 inline-flex items-center gap-2 tag mb-10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B5BDB]" />
              Москва · Real Estate Analytics
            </div>

            {/* Headline */}
            <h1 className="h-enter-2 font-display text-5xl sm:text-6xl lg:text-[72px] xl:text-[82px] leading-[1.02] tracking-tight text-white mb-3">
              Проверяем объекты.
            </h1>
            <h1 className="h-enter-3 font-display text-5xl sm:text-6xl lg:text-[72px] xl:text-[82px] leading-[1.02] tracking-tight mb-3">
              <span className="accent-text">Считаем стоимость.</span>
            </h1>
            <h1 className="h-enter-4 font-display text-5xl sm:text-6xl lg:text-[72px] xl:text-[82px] leading-[1.02] tracking-tight text-white mb-10">
              Снижаем риск сделки
              <span className={`text-[#3B5BDB] ${cursor ? 'opacity-100' : 'opacity-0'}`}>.</span>
            </h1>

            {/* Sub */}
            <p className="h-enter-5 text-[16px] lg:text-[18px] text-[#566082] leading-[1.7] max-w-xl mb-10">
              Работаем с частными инвесторами, агентствами и девелоперами в Москве.
              Due diligence, valuation, инвестиционная аналитика.
            </p>

            {/* CTAs */}
            <div className="h-enter-5 flex flex-col sm:flex-row gap-4 mb-16">
              <NavLink to="/contact" className="btn-primary">
                Проверить объект
                <ArrowRight size={15} />
              </NavLink>
              <NavLink to="/services" className="btn-secondary">
                Все услуги
              </NavLink>
            </div>

            {/* Stats */}
            <div className="h-enter-5 grid grid-cols-3 max-w-md border border-[rgba(59,91,219,0.12)] divide-x divide-[rgba(59,91,219,0.12)]">
              {[
                { val: '3–5', sub: 'дней на\ndue diligence' },
                { val: '50+', sub: 'объектов\nпроверено' },
                { val: 'MSK', sub: 'Пресненская\nнаб., 1' },
              ].map(({ val, sub }) => (
                <div key={val} className="px-5 py-4">
                  <p className="font-display text-2xl text-white font-bold leading-none mb-1">{val}</p>
                  <p className="font-mono text-[10px] text-[#566082] leading-relaxed whitespace-pre-line tracking-wide">
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="h-enter-5 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden lg:flex">
          <span className="font-mono text-[9px] text-[#566082] tracking-widest">SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-[rgba(59,91,219,0.4)] to-transparent" />
        </div>
      </section>

      <Marquee />

      {/* ─── SERVICES ──────────────────────────────────────── */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="deco-num">02</div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="sr mono-label mb-3">Услуги</p>
              <h2 className="sr sr-d1 font-display text-4xl lg:text-5xl text-white leading-tight">
                Что мы делаем
              </h2>
            </div>
            <NavLink to="/services" className="sr sr-d2 btn-ghost self-start lg:self-auto">
              Подробнее об услугах <ArrowRight size={14} />
            </NavLink>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {services.map(({ icon: Icon, label, title, desc, price, to }, i) => (
              <NavLink
                key={title}
                to={to}
                className={`sr sr-d${i + 1} card card-top-line relative overflow-hidden p-7 flex flex-col group`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="border border-[rgba(59,91,219,0.25)] bg-[rgba(59,91,219,0.06)] p-3">
                    <Icon size={18} className="text-[#748FFC]" />
                  </div>
                  <span className="font-mono text-[10px] text-[#566082] tracking-wider">{label}</span>
                </div>
                <h3 className="font-display text-xl text-white mb-3 font-semibold">{title}</h3>
                <p className="text-[14px] text-[#566082] leading-relaxed mb-6 flex-1">{desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] text-[#748FFC]">{price}</span>
                  <ArrowRight size={15} className="text-[#566082] group-hover:text-[#748FFC] group-hover:translate-x-1 transition-all" />
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY US ────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 border-y border-[rgba(59,91,219,0.1)] bg-[rgba(59,91,219,0.02)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="sr mono-label mb-10">Почему обращаются к нам</p>
          <div className="grid lg:grid-cols-3 gap-6">
            {reasons.map(({ num, title, text }, i) => (
              <div key={num} className={`sr sr-d${i + 1} accent-bar`}>
                <p className="font-mono text-[#3B5BDB] text-sm font-medium mb-3">{num}</p>
                <h3 className="font-display text-xl text-white font-semibold mb-3 leading-snug">{title}</h3>
                <p className="text-[14px] text-[#566082] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ───────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none opacity-60" />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <p className="sr mono-label mb-5">Начать работу</p>
          <h2 className="sr sr-d1 font-display text-4xl lg:text-5xl text-white leading-tight mb-5">
            Есть конкретный объект или задача?
          </h2>
          <p className="sr sr-d2 text-[#566082] text-[15px] leading-relaxed mb-10 max-w-md mx-auto">
            Оставьте адрес объекта или опишите задачу — ответим в течение рабочего дня
            с конкретным предложением.
          </p>
          <div className="sr sr-d3 flex flex-col sm:flex-row gap-4 justify-center">
            <NavLink to="/contact" className="btn-primary">
              Оставить заявку
              <ArrowRight size={15} />
            </NavLink>
            <NavLink to="/cases" className="btn-secondary">
              Посмотреть сценарии работы
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  )
}
