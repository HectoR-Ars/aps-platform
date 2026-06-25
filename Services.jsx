import { NavLink } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

function Check({ children }) {
  return (
    <li className="flex items-start gap-3 text-[14px] text-[#566082] leading-relaxed">
      <CheckCircle2 size={15} className="text-[#3B5BDB] shrink-0 mt-0.5" />
      <span>{children}</span>
    </li>
  )
}

function ServiceBlock({ id, num, title, subtitle, what, includes, result, timing, price, featured }) {
  return (
    <div id={id} className="sr relative overflow-hidden grid lg:grid-cols-[1fr_380px] gap-0 border border-[rgba(59,91,219,0.15)] bg-[#08091A]">
      {featured && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#3B5BDB] via-[#748FFC] to-transparent" />
      )}
      {/* Left */}
      <div className="p-8 lg:p-10 border-r border-[rgba(59,91,219,0.1)]">
        <div className="flex items-center gap-4 mb-6">
          <span className="font-mono text-[#3B5BDB] text-sm">{num}</span>
          <div className="h-px flex-1 bg-gradient-to-r from-[rgba(59,91,219,0.3)] to-transparent" />
        </div>
        <h2 className="font-display text-3xl lg:text-4xl text-white font-bold leading-tight mb-2">{title}</h2>
        <p className="font-mono text-[12px] text-[#748FFC] mb-6 tracking-wide">{subtitle}</p>
        <p className="text-[15px] text-[#566082] leading-[1.7] mb-8">{what}</p>

        <p className="mono-label mb-4">Что проверяем / анализируем</p>
        <ul className="space-y-3">
          {includes.map((item) => <Check key={item}>{item}</Check>)}
        </ul>
      </div>

      {/* Right */}
      <div className="p-8 lg:p-10 flex flex-col justify-between bg-[rgba(59,91,219,0.03)]">
        <div>
          <p className="mono-label mb-5">Результат</p>
          <div className="space-y-3 mb-8">
            {result.map((r) => (
              <div key={r} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B5BDB] shrink-0 mt-2" />
                <span className="text-[14px] text-[#E2E8F5] leading-relaxed">{r}</span>
              </div>
            ))}
          </div>
          <div className="line-muted mb-6" />
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <p className="mono-label mb-2">Срок</p>
              <p className="font-display text-lg text-white font-semibold">{timing}</p>
            </div>
            <div>
              <p className="mono-label mb-2">Стоимость</p>
              <p className="font-display text-lg text-[#748FFC] font-semibold">{price}</p>
            </div>
          </div>
        </div>
        <NavLink to="/contact" className="btn-primary justify-center w-full">
          Заказать
          <ArrowRight size={14} />
        </NavLink>
      </div>
    </div>
  )
}

const services = [
  {
    id: 'due-diligence',
    num: '01',
    title: 'Due Diligence',
    subtitle: 'Юридическая проверка объекта перед сделкой',
    what: 'Полная проверка юридической чистоты объекта по открытым реестрам, базам судов и исполнительных производств. Выявляем скрытые риски, которые не видны при обычном просмотре объявления.',
    includes: [
      'История переходов прав собственности (10+ лет) по ЕГРН',
      'Обременения: ипотека, залог, аренда, сервитут',
      'Аресты и ограничения по базам ФССП и судов',
      'Судебные споры по объекту и собственнику — арбитраж, общая юрисдикция',
      'Банкротство собственника (физ. и юр. лицо)',
      'Несогласованные перепланировки — БТИ, Росреестр',
      'Соответствие технических характеристик документам',
    ],
    result: [
      'Заключение А4, 15–25 страниц',
      'Сводная таблица рисков с оценкой критичности',
      'Рекомендация: входить в сделку / торговаться / отказаться',
    ],
    timing: '3–5 дней',
    price: 'от 9 000 ₽',
    featured: true,
  },
  {
    id: 'valuation',
    num: '02',
    title: 'Valuation',
    subtitle: 'Оценка рыночной стоимости объекта',
    what: 'Определяем справедливую цену объекта на основе реальных сделок и предложений, а не субъективного мнения. Используем сравнительный и доходный методы в зависимости от типа объекта.',
    includes: [
      'Выборка аналогов на ЦИАН, Авито, Домофонд — 20–40 объектов',
      'Корректировки по площади, этажу, ремонту, инфраструктуре',
      'Доходный подход для коммерческих объектов (NOI, cap rate)',
      'Анализ динамики цен по локации за 12 мес.',
      'Прогноз стоимости на 6–12 месяцев',
      'Арендный потенциал: ставка, yield, окупаемость',
    ],
    result: [
      'Справедливый диапазон цены на дату оценки',
      'Переговорный ориентир: минимум / целевая цена',
      'Прогноз стоимости и аренды на 6–12 мес.',
    ],
    timing: '2–3 дня',
    price: 'от 5 000 ₽',
  },
  {
    id: 'investment',
    num: '03',
    title: 'Инвестиционная аналитика',
    subtitle: 'Выбор объекта и анализ доходности для инвестора',
    what: 'Для тех, кто покупает не для жизни, а для дохода. Сравниваем объекты или районы, считаем доходность и помогаем выбрать оптимальную точку входа под конкретную инвестиционную задачу.',
    includes: [
      'Сравнительный анализ 3–5 объектов или районов',
      'Расчёт cap rate, gross yield, net yield по каждому варианту',
      'IRR и срок окупаемости при разных сценариях аренды',
      'Анализ конкурентного предложения по аренде в локации',
      'Инфраструктура района: метро, транспорт, новая застройка',
      'Прогноз роста стоимости на 1–3 года',
      'Рекомендация по стратегии: buy-to-let, fix-and-flip, hold',
    ],
    result: [
      'Сравнительная таблица объектов / локаций',
      'Финансовая модель доходности (XLS или PDF)',
      'Рекомендация по оптимальному варианту входа',
    ],
    timing: '4–6 дней',
    price: 'от 15 000 ₽',
  },
  {
    id: 'deal-support',
    num: '04',
    title: 'Сопровождение сделки',
    subtitle: 'Полный цикл: от проверки объекта до регистрации права',
    what: 'Ведём сделку от первого контакта с продавцом до получения выписки из ЕГРН. Контролируем документы, движение денег и соблюдение условий на каждом этапе.',
    includes: [
      'Due diligence объекта и собственника',
      'Анализ и согласование условий ДКП / договора аренды',
      'Рекомендации по форме расчётов: аккредитив, ячейка, эскроу',
      'Сопровождение подписания и подачи на регистрацию',
      'Консультация по структуре сделки: физ. лицо, ИП, ООО',
      'Контроль сроков и условий переоформления',
    ],
    result: [
      'Сделка закрыта с минимальным правовым риском',
      'Все документы проверены на каждом этапе',
      'Рекомендации по налоговой структуре сделки',
    ],
    timing: 'по задаче',
    price: 'индивидуально',
  },
]

export default function Services() {
  return (
    <div className="page-content pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-6">
        <p className="sr mono-label mb-4">Услуги</p>
        <h1 className="sr sr-d1 font-display text-5xl lg:text-6xl text-white font-bold leading-tight mb-4">
          Что мы делаем
        </h1>
        <p className="sr sr-d2 text-[#566082] text-[16px] leading-relaxed max-w-xl">
          Четыре направления работы — от быстрой проверки конкретного объекта
          до полного сопровождения инвестиционной сделки.
        </p>
      </div>

      {/* Quick nav */}
      <div className="sr max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-wrap gap-3">
        {services.map(({ id, num, title }) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex items-center gap-2 border border-[rgba(59,91,219,0.2)] px-4 py-2 text-[13px] text-[#566082] hover:border-[#3B5BDB] hover:text-white transition-all"
          >
            <span className="font-mono text-[#3B5BDB] text-[11px]">{num}</span>
            {title}
          </a>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-6">
        {services.map((s) => (
          <ServiceBlock key={s.id} {...s} />
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-20">
        <div className="sr card-accent p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <p className="mono-label mb-2">Нужна консультация?</p>
            <p className="font-display text-2xl text-white font-semibold">
              Не знаете, какая услуга подходит — опишите задачу.
            </p>
          </div>
          <NavLink to="/contact" className="btn-primary shrink-0">
            Написать нам
            <ArrowRight size={14} />
          </NavLink>
        </div>
      </div>
    </div>
  )
}
