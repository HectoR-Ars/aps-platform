import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const cases = [
  {
    num: '01',
    tag: 'Частный покупатель',
    title: 'Due diligence квартиры в Хамовниках — скрытое обременение',
    context:
      'Клиент нашёл квартиру на ЦИАН за 28 млн ₽. Внешне — чистый объект, свежий ремонт. Обратился за проверкой перед внесением аванса.',
    problem:
      'При проверке выявили незакрытый исполнительный лист на собственника (1,2 млн ₽) и ипотеку, которая формально погашена, но обременение не снято в ЕГРН.',
    solution:
      'Подготовили заключение с описанием рисков. Дали рекомендацию: не вносить аванс до снятия обременения и закрытия ИЛ, согласовать снижение цены как компенсацию за риск.',
    result: 'Клиент договорился о снижении цены на 800 000 ₽ и дождался снятия всех обременений перед подписанием ДКП.',
    services: ['Due Diligence'],
    metrics: [
      { label: 'Срок проверки', val: '4 дня' },
      { label: 'Снижение цены', val: '−800 000 ₽' },
      { label: 'Объект', val: 'Хамовники' },
    ],
  },
  {
    num: '02',
    tag: 'Частный инвестор',
    title: 'Выбор между тремя объектами под сдачу в аренду',
    context:
      'Инвестор рассматривал три однушки в разных районах Москвы (8–12 млн ₽) для покупки под долгосрочную аренду. Нужен был анализ реальной доходности каждого варианта.',
    problem:
      'Собственные расчёты давали разброс от 4% до 7% yield — без учёта реального спроса на аренду, конкуренции и ликвидности объектов.',
    solution:
      'Провели valuation и инвестиционную аналитику по всем трём объектам. Посчитали net yield с учётом реальных ставок аренды по локации, налогов и простоев.',
    result: 'Клиент выбрал объект с net yield 5,8% вместо 4,2% по двум другим. Инвестиция окупается на 18 месяцев быстрее.',
    services: ['Valuation', 'Инвестиционная аналитика'],
    metrics: [
      { label: 'Вариантов рассмотрено', val: '3' },
      { label: 'Net yield выбранного', val: '5.8%' },
      { label: 'Срок анализа', val: '5 дней' },
    ],
  },
  {
    num: '03',
    tag: 'Агентство недвижимости',
    title: 'Аналитическая поддержка 15 сделок в месяц на аутсорс',
    context:
      'Агентство средней руки (12 агентов, Москва) хотело ускорить закрытие сделок и усилить доверие клиентов за счёт независимой проверки объектов.',
    problem:
      'Проверка каждого объекта занимала у агентов 2–3 дня, отвлекала от продаж. Клиенты периодически отказывались от сделки, ссылаясь на отсутствие прозрачности.',
    solution:
      'Подключили агентство как партнёра — берём due diligence объектов в аутсорс. Отчёты оформляем в нейтральном стиле без брендинга Arselgov (white-label).',
    result: 'Агентство закрывает на 20% больше сделок. Срок подготовки к сделке сократился с 9 до 5 дней. Клиенты получают независимый отчёт — это снимает возражения.',
    services: ['Due Diligence', 'White-label отчёты'],
    metrics: [
      { label: 'Объектов в месяц', val: '15+' },
      { label: 'Рост закрытий', val: '+20%' },
      { label: 'Сокращение срока', val: '−4 дня' },
    ],
  },
  {
    num: '04',
    tag: 'Девелопер',
    title: 'Аналитика района для позиционирования нового проекта',
    context:
      'Небольшой девелопер выходил с новым ЖК в Южном Бутово. Нужно было понять, как позиционировать продукт и какие характеристики являются реальными УТП в этой локации.',
    problem:
      'Внутренняя оценка конкурентного окружения основывалась на общих данных без детализации по метражам, отделке и аудитории покупателей.',
    solution:
      'Подготовили аналитику по локации: 18 конкурирующих проектов, разбивка по ценовым сегментам, скорость продаж, профиль покупателя. Определили незанятые ниши.',
    result: 'Девелопер скорректировал mix юнитов: увеличил долю двушек, добавил опцию отделки white box — это не было представлено у конкурентов в данном районе.',
    services: ['Инвестиционная аналитика', 'Market Analytics'],
    metrics: [
      { label: 'Конкурентов проанализировано', val: '18' },
      { label: 'Срок', val: '6 дней' },
      { label: 'Локация', val: 'Юж. Бутово' },
    ],
  },
]

const process = [
  { step: '01', title: 'Заявка', text: 'Вы оставляете адрес объекта или описываете задачу. Уточняем детали в переписке.' },
  { step: '02', title: 'Объём работы', text: 'Определяем состав анализа, срок и стоимость. Подтверждаем в письменном виде.' },
  { step: '03', title: 'Анализ', text: 'Собираем данные из ЕГРН, ФССП, судебных баз, ЦИАН. Формируем выводы.' },
  { step: '04', title: 'Отчёт', text: 'Передаём структурированный отчёт с конкретной рекомендацией.' },
]

export default function Cases() {
  return (
    <div className="page-content pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12">
        <p className="sr mono-label mb-4">Сценарии работы</p>
        <h1 className="sr sr-d1 font-display text-5xl lg:text-6xl text-white font-bold leading-tight mb-4">
          Как мы работаем<br />на практике
        </h1>
        <p className="sr sr-d2 text-[#566082] text-[16px] leading-relaxed max-w-xl">
          Четыре реальных сценария — какую задачу решали, что нашли, что порекомендовали.
        </p>
      </div>

      {/* Cases */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 space-y-5">
        {cases.map(({ num, tag, title, context, problem, solution, result, services, metrics }, i) => (
          <div key={num} className={`sr sr-d${Math.min(i + 1, 4)} card-static relative overflow-hidden`}>
            {/* Top accent line */}
            <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-[#3B5BDB] to-transparent" />

            <div className="grid lg:grid-cols-[1fr_280px]">
              {/* Main */}
              <div className="p-8 lg:p-10 lg:border-r border-[rgba(59,91,219,0.1)]">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="font-mono text-[#3B5BDB] text-sm">{num}</span>
                  <span className="tag">{tag}</span>
                  {services.map((s) => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>
                <h2 className="font-display text-2xl lg:text-3xl text-white font-bold leading-snug mb-6">{title}</h2>

                <div className="space-y-5">
                  {[
                    { label: 'Контекст', text: context },
                    { label: 'Что нашли', text: problem },
                    { label: 'Что сделали', text: solution },
                    { label: 'Результат', text: result, accent: true },
                  ].map(({ label, text, accent }) => (
                    <div key={label}>
                      <p className="mono-label mb-2">{label}</p>
                      <p className={`text-[14px] leading-relaxed ${accent ? 'text-[#E2E8F5]' : 'text-[#566082]'}`}>
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics sidebar */}
              <div className="p-8 flex flex-col justify-between bg-[rgba(59,91,219,0.03)]">
                <div>
                  <p className="mono-label mb-5">Ключевые данные</p>
                  <div className="space-y-4">
                    {metrics.map(({ label, val }) => (
                      <div key={label} className="border-b border-[rgba(59,91,219,0.1)] pb-4">
                        <p className="font-mono text-[10px] text-[#566082] mb-1 tracking-wide">{label}</p>
                        <p className="font-display text-xl text-[#748FFC] font-bold">{val}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <NavLink to="/contact" className="btn-secondary mt-6 justify-center text-[12px] w-full">
                  Похожая задача?
                </NavLink>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Process */}
      <div className="border-y border-[rgba(59,91,219,0.1)] bg-[rgba(59,91,219,0.02)] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="sr mono-label mb-10">Как устроена работа</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map(({ step, title, text }, i) => (
              <div key={step} className={`sr sr-d${i + 1} proc-connector`}>
                <p className="font-mono text-[#3B5BDB] font-medium text-sm mb-4">{step}</p>
                <h3 className="font-display text-xl text-white font-semibold mb-2">{title}</h3>
                <p className="text-[13px] text-[#566082] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 text-center">
        <p className="sr mono-label mb-4">Готовы начать?</p>
        <h2 className="sr sr-d1 font-display text-4xl text-white font-bold mb-5">
          Опишите ваш объект или задачу
        </h2>
        <p className="sr sr-d2 text-[#566082] text-[15px] mb-8 max-w-md mx-auto leading-relaxed">
          Оставьте заявку — ответим с конкретным предложением в течение рабочего дня.
        </p>
        <NavLink to="/contact" className="sr sr-d3 btn-primary inline-flex">
          Оставить заявку <ArrowRight size={14} />
        </NavLink>
      </div>
    </div>
  )
}
