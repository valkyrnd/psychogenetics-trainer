// Логика работы интерактивного веб-тренажера
// Дисциплины:
// 1. «Психогенетика» (95 вопросов, семинары 1–5 и базовые понятия)
// 2. «Психогенетика 2» (120 вопросов: семинары 6–12)
// 3. «Дизайн исследования» (200 вопросов)
// 4. «Дизайн экспериментальных исследований» (106 вопросов: тесты, сопоставления, 15 открытых кейс-задач и 8 открытых вопросов)

const ICONS = {
  dna: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m17 6-2.5-2.5"/><path d="m14 8-1-1"/><path d="m7 18 2.5 2.5"/><path d="m3.5 14.5.5.5"/><path d="m20 9 .5.5"/><path d="m6.5 12.5 1 1"/><path d="m16.5 10.5 1 1"/><path d="m10 16 1.5 1.5"/></svg>`,
  brain: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>`,
  compass: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  flask: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  bulb: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
};

const GLOSSARY_PSYCHOGENETICS_DATA = [
  {
    term: "Психогенетика",
    badge: "Определение",
    desc: "Научная дисциплина на стыке психологии и генетики, предметом которой является соотношение и взаимодействие наследственных и средовых детерминант в формировании межиндивидуальной вариативности психологических и психофизиологических признаков (И.В. Равич-Щербо)."
  },
  {
    term: "1865 год",
    badge: "История",
    desc: "Условный год зарождения психогенетики: выход работы Фрэнсиса Гальтона «Наследственный талант и характер», где впервые выдвинута идея о наследуемости психических качеств и сопоставлены понятия «nature» и «nurture»."
  },
  {
    term: "1900 год",
    badge: "История",
    desc: "Официальный год рождения науки генетики: повторное независимое переоткрытие законов Грегора Менделя тремя ботаниками — К. Корренсом, Э. Чермаком и Х. де Фризом."
  },
  {
    term: "1909 год",
    badge: "История",
    desc: "В. Иоганнсен предложил фундаментальные понятия: «ген», «генотип» и «фенотип»."
  },
  {
    term: "Геном",
    badge: "Определение",
    desc: "Полная совокупность всего наследственного генетического материала клетки человека. Включает ядерный геном (23 пары хромосом в ядре) и митохондриальную ДНК (мтДНК). Лишь ~1,5% генома непосредственно кодирует белки."
  },
  {
    term: "Генотип",
    badge: "Определение",
    desc: "Индивидуальный набор генов и аллелей конкретного организма, формирующийся в момент зачатия (слияния половых клеток) и остающийся строго неизменным во всех соматических клетках на протяжении жизни."
  },
  {
    term: "Фенотип",
    badge: "Определение",
    desc: "Совокупность всех наблюдаемых и измеряемых свойств организма (анатомических, физиологических, биохимических, психологических и поведенческих). Формируется в онтогенезе: Фенотип = Генотип + Среда + Генотип-средовые эффекты (G×E)."
  },
  {
    term: "Кариотип",
    badge: "Определение",
    desc: "Полный качественный и количественный хромосомный набор нормальной клетки организма. У человека кариотип состоит из 46 хромосом: 22 пары аутосом и 1 пара половых хромосом (46,XX у женщин и 46,XY у мужчин)."
  },
  {
    term: "Локус",
    badge: "Генетика",
    desc: "Точное фиксированное местоположение («топографический адрес») конкретного гена или маркера на хромосоме."
  },
  {
    term: "Аллели",
    badge: "Генетика",
    desc: "Различные альтернативные формы одного и того же гена, расположенные в одинаковых локусах гомологичных парных хромосом и определяющие варианты развития одного признака."
  },
  {
    term: "Аутосомы",
    badge: "Генетика",
    desc: "Парные хромосомы, одинаковые по строению и составу у мужских и женских организмов. У человека 22 пары аутосом (44 штуки)."
  },
  {
    term: "Половые хромосомы",
    badge: "Генетика",
    desc: "Хромосомы, определяющие биологический пол организма: X и Y хромомы (XX — женский гомогаметный пол, XY — мужской гетерогаметный пол)."
  },
  {
    term: "Хроматин",
    badge: "Молекулярное",
    desc: "Нуклеопротеидный комплекс в ядре клетки, состоящий из двухцепочечной ДНК и белков-гистонов. Эухроматин — открытый, активный; гетерохроматин — плотно упакованный, неактивный."
  },
  {
    term: "Качественные признаки",
    badge: "Генетика",
    desc: "Дискретные признаки, определяемые описательным путем (по принципу «есть / нет» или альтернативных категорий): группа крови, цвет глаз, форма мочки уха."
  },
  {
    term: "Количественные признаки",
    badge: "Генетика",
    desc: "Непрерывные признаки, требующие измерения и имеющие континуум выраженности (рост, масса, уровень IQ, показатели экстраверсии и нейротизма). Большинство психологических признаков — количественные."
  },
  {
    term: "Полимерия",
    badge: "Генетика",
    desc: "Тип взаимодействия неаллельных генов, при котором несколько генов аддитивно (суммарно) усиливают выраженность одного количественного признака (интеллект, рост, цвет кожи)."
  },
  {
    term: "Эпистаз",
    badge: "Генетика",
    desc: "Подавление фенотипического проявления гена одного локуса неаллельным геном другого локуса (геном-супрессором / ингибитором)."
  },
  {
    term: "Кодоминирование",
    badge: "Генетика",
    desc: "Форма взаимодействия аллелей одного гена, при которой у гетерозиготы одновременно и полно выражаются оба продукта (пример: IV группа крови AB, где экспрессируются и IA, и IB)."
  },
  {
    term: "Общесемейная (разделенная) среда",
    badge: "Среда",
    desc: "Средовые условия, общие для всех детей в семье, увеличивающие их взаимное сходство: доход родителей, жилищные условия, книги дома, традиции семьи."
  },
  {
    term: "Индивидуальная (неразделенная) среда",
    badge: "Среда",
    desc: "Уникальные для каждого ребенка жизненные события и контакты, делающие родственников непохожими друг на друга: личный круг друзей, перенесенные болезни, личный субъективный опыт."
  },
  {
    term: "Генотип-средовое взаимодействие (G×E)",
    badge: "Среда",
    desc: "Зависимость проявления генотипа от внешней среды: один и тот же генотип в разных средах дает разные фенотипы (опыты Трайона с «умными» и «глупыми» крысами в обогащенной/обедненной средах)."
  },
  {
    term: "Генотип-средовая ковариация",
    badge: "Среда",
    desc: "Неслучайное распределение сред между разными генотипами. Делится на 3 типа: пассивная (среда от родителей), реактивная (отклик социума на задатки ребенка), активная (самостоятельный выбор среды индивидом)."
  },
  {
    term: "Ассортативность",
    badge: "Среда",
    desc: "Неслучайность заключения браков на основе фенотипического сходства супругов (по уровню образования, интеллекту, социально-экономическому положению)."
  },
  {
    term: "Эпигенетика",
    badge: "Определение",
    desc: "Изменения активности и экспрессии генов, передающиеся при делении клеток, происходящие без изменения самой нуклеотидной последовательности ДНК (метилирование ДНК, ацетилирование гистонов)."
  },
  {
    term: "Стресс-реализующая система (САС)",
    badge: "Определение",
    desc: "Симпато-адреналовая система, мгновенно мобилизующая организм при стресс-сигнале: выброс адреналина и норадреналина, усиление кровотока и энергообмена."
  },
  {
    term: "GWAS",
    badge: "Методы",
    desc: "Полногеномный поиск ассоциаций (Genome-Wide Association Studies) — метод сканирования сотен тысяч однонуклеотидных полиморфизмов (SNP) для выявления связей вариантов ДНК со свойствами психики и болезнями."
  }
];

// ----------------- КОНФИГУРАЦИЯ ДИСЦИПЛИН -----------------
const DISCIPLINES = {
  psychogenetics: {
    id: "psychogenetics",
    title: "Психогенетика",
    iconSvg: ICONS.dna,
    subtitle: "Тренажер тестов и ключевых понятий курса",
    footerText: "Психогенетика — тренажер тестов и терминов",
    questions: (typeof QUESTIONS_DATA !== 'undefined' ? QUESTIONS_DATA : []),
    glossary: GLOSSARY_PSYCHOGENETICS_DATA,
    cheatSheetTitle: "Базовые опоры психогенетики",
    cheatSheetItems: [
      {
        term: "1865 год",
        tag: "История",
        title: "1865 — Психогенетика, 1900 — Генетика",
        desc: "<strong>1865:</strong> работа Ф. Гальтона «Наследственный талант и характер» (зарождение психогенетики). <strong>1900:</strong> переоткрытие законов Менделя. <strong>1909:</strong> термины В. Иоганнсена."
      },
      {
        term: "Геном",
        tag: "Определение",
        title: "Геном",
        desc: "Вся совокупность наследственного генетического материала клетки (23 пары хромосом ядра и кольцевая мтДНК). Около 1,5% кодирует белки."
      },
      {
        term: "Генотип",
        tag: "Определение",
        title: "Генотип",
        desc: "Индивидуальная генетическая конституция (набор генов и аллелей), возникает при зачатии и остается стабильной во всех соматических клетках."
      },
      {
        term: "Фенотип",
        tag: "Определение",
        title: "Фенотип",
        desc: "Совокупность всех наблюдаемых свойств организма: биохимия, морфология, IQ, темперамент, поведение. Формула: Фенотип = Генотип + Среда + (G×E)."
      },
      {
        term: "Кариотип",
        tag: "Определение",
        title: "Кариотип",
        desc: "Хромосомный паспорт вида: у человека 46 хромосом (22 пары аутосом и 1 пара половых XX/XY)."
      },
      {
        term: "среда",
        tag: "Среда",
        title: "Среда и ковариация (G×E)",
        desc: "<strong>Разделенная:</strong> общесемейная (сходство). <strong>Неразделенная:</strong> уникальный опыт (различия). <strong>Ковариация:</strong> пассивная, реактивная, активная."
      }
    ],
    categories: [
      { value: "all", title: "Все темы курса (95)" },
      { value: "definitions", title: "Определения и термины (Геном, Фенотип...)" },
      { value: "history_basics", title: "Введение и история (1865 г., Гальтон...)" },
      { value: "molecular", title: "Молекулярные основы (ДНК, РНК, код...)" },
      { value: "genetics_laws", title: "Законы Менделя и взаимодействия генов" },
      { value: "environment", title: "Среда и генотип-средовые эффекты" },
      { value: "regulation_stress", title: "Регуляция генов и стресс" },
      { value: "methods", title: "Методы психогенетики (близнецы, GWAS...)" },
      { value: "personality_iq", title: "Личность, интеллект, нейрохимия" }
    ],
    modes: [
      { value: "5", title: "Блиц: 5 вопросов", default: true },
      { value: "10", title: "Марафон: 10 вопросов" },
      { value: "all", title: "Все вопросы пула" }
    ]
  },

  psychogenetics2: {
    id: "psychogenetics2",
    title: "Психогенетика 2",
    iconSvg: ICONS.brain,
    subtitle: "Семинары 6–12: психофизиология, гены личности, онтогенез, интеллект и клиника",
    footerText: "Психогенетика 2 — семинары 6–12 (магистратура)",
    questions: (typeof QUESTIONS_PSYCH2_DATA !== 'undefined' ? QUESTIONS_PSYCH2_DATA : []),
    glossary: (typeof GLOSSARY_PSYCH2_DATA !== 'undefined' ? GLOSSARY_PSYCH2_DATA : []),
    cheatSheetTitle: "Опорный конспект: Семинары 6–12",
    cheatSheetItems: [
      {
        term: "Альфа-ритм",
        tag: "Психофизиология",
        title: "Мозг, ФАМ, пол и темперамент (Сем. 6)",
        desc: "<strong>Альфа-ритм:</strong> h² ~75–85 %. <strong>Ген SRY:</strong> мужская дифференциация. <strong>М. Аннетт:</strong> теория правого сдвига (RS+). <strong>EAS:</strong> эмоциональность, активность, общительность (~40–60 %)."
      },
      {
        term: "COMT",
        tag: "Личность и гены",
        title: "Нейрохимия и гены личности (Сем. 7)",
        desc: "<strong>Big Five:</strong> ~40–50 % гены, ~50 % индивидуальная среда. <strong>Клонингер:</strong> дофамин / серотонин / норадреналин. <strong>Гены:</strong> 5-HTTLPR, MAOA, DRD4, COMT (Val158Met), BDNF, NR3C1."
      },
      {
        term: "Онтопсихогенетика",
        tag: "Онтопсихогенетика",
        title: "Возраст и близнецы (Сем. 8)",
        desc: "<strong>Преемственность:</strong> «старые» гены. <strong>Гетерохронность:</strong> «новые» гены + индивидуальная среда. <strong>Близнецовость:</strong> криптофазия; по Егоровой/Чертковой успеваемость не ниже, чем у синглетонов."
      },
      {
        term: "Эффект Флинна",
        tag: "Интеллект",
        title: "Интеллект и одаренность (Сем. 9)",
        desc: "<strong>Динамика IQ:</strong> ~20 % в детстве -> ~60–80 % у взрослых. <strong>Эффект Флинна:</strong> вековой рост IQ. <strong>Левонтин:</strong> внутригрупповая h² ≠ межгрупповым различиям. <strong>Эмердженез:</strong> гениальность."
      },
      {
        term: "Фенилкетонурия",
        tag: "Нарушения развития",
        title: "Нарушения развития и МГК (Сем. 10)",
        desc: "<strong>РАС:</strong> ~70–90 %; <strong>СДВГ:</strong> ~70–80 %; <strong>Дислексия:</strong> ~50–70 % (DCDC2, KIAA0319). <strong>ФКУ:</strong> коррекция диетой. <strong>МГК:</strong> недирективность и снятие чувства вины."
      },
      {
        term: "Биопсихосоциальная",
        tag: "Клиника и терапия",
        title: "Психопатология и терапия (Сем. 11–12)",
        desc: "<strong>Шизофрения:</strong> ~1 % риск, ~45–50 % МЗ; модель порога. <strong>БАР:</strong> ~65–80 %. <strong>Алкоголизм:</strong> ADH1B/ALDH2. <strong>Сем. 12:</strong> модель Энгела, генограмма (3+ поколения), темперамент в схематерапии."
      }
    ],
    categories: [
      { value: "all", title: "Все темы курса (120)" },
      { value: "sem6_psychophys_temp", title: "Сем. 6: Психофизиология, пол/гендер, левшество, темперамент" },
      { value: "sem7_personality_genes", title: "Сем. 7: Большая пятерка, Клонингер и гены личности" },
      { value: "sem8_ontogenetics", title: "Сем. 8: Возрастная психогенетика, близнецы, долголетие" },
      { value: "sem9_intelligence", title: "Сем. 9: Интеллект, фактор g, динамика IQ, одаренность" },
      { value: "sem10_dev_disorders", title: "Сем. 10: Нарушения развития (РАС, СДВГ, дислексия, ФКУ) и МГК" },
      { value: "sem11_psychopathology", title: "Сем. 11: Психогенетика психопатологии, зависимостей и агрессии" },
      { value: "sem12_clinical_counseling", title: "Сем. 12: Клиническая психология, генограмма и схематерапия" }
    ],
    modes: [
      { value: "5", title: "Блиц: 5 вопросов", default: true },
      { value: "10", title: "Марафон: 10 вопросов" },
      { value: "all", title: "Все вопросы пула" }
    ]
  },

  experimental_design: {
    id: "experimental_design",
    title: "Дизайн исследования",
    iconSvg: ICONS.compass,
    subtitle: "Общий курс: шкалы, переменные, наблюдение, планы, этика",
    footerText: "Дизайн исследования — общий курс методологии",
    questions: (typeof QUESTIONS_DESIGN_DATA !== 'undefined' ? QUESTIONS_DESIGN_DATA : []),
    glossary: (typeof GLOSSARY_DESIGN_DATA !== 'undefined' ? GLOSSARY_DESIGN_DATA : []),
    cheatSheetTitle: "Шпаргалка общего курса (шкалы, переменные, методы)",
    cheatSheetItems: [
      {
        term: "Шкалы",
        tag: "Шкалы",
        title: "Шкалы измерения (С. Стивенс)",
        desc: "<strong>Номинативная:</strong> имена (пол, зачетка). <strong>Порядковая:</strong> ранги (оценки, Лайкерт). <strong>Интервальная:</strong> условный 0 (IQ, °C). <strong>Отношений:</strong> абсолютный 0 (время, возраст, °K)."
      },
      {
        term: "Независимая переменная",
        tag: "Переменные",
        title: "Независимая и зависимая переменные",
        desc: "<strong>НП</strong> — варьируемая или отбираемая причина (активная или субъектная). <strong>ЗП</strong> — регистрируемый отклик и предполагаемое следствие."
      },
      {
        term: "Наблюдение",
        tag: "Методология",
        title: "Метод наблюдения",
        desc: "Целенаправленное восприятие без вмешательства: включенное/невключенное, открытое/скрытое, полевое/лабораторное, стандартизированное/свободное."
      },
      {
        term: "Ананьев",
        tag: "Методология",
        title: "Классификация Б.Г. Ананьева",
        desc: "1) Организационные; 2) Эмпирические (обсервационные, эксперимент, психодиагностика, праксиметрические, биографические); 3) Обработки; 4) Интерпретационные."
      },
      {
        term: "Проблема",
        tag: "Методология",
        title: "Программа исследования",
        desc: "<strong>Проблема:</strong> знание о незнании. <strong>Объект:</strong> носитель явления. <strong>Предмет:</strong> изучаемая сторона объекта. <strong>Гипотеза:</strong> проверяемое предположение."
      },
      {
        term: "Выборка",
        tag: "Выборка",
        title: "Выборка и репрезентативность",
        desc: "<strong>Генеральная совокупность:</strong> вся популяция. <strong>Репрезентативность:</strong> воспроизведение свойств популяции (рандомизация, стратификация, квоты)."
      }
    ],
    categories: [
      { value: "all", title: "Все темы курса (200)" },
      { value: "scales_tasks", title: "Задачи на шкалы измерения (Семинар 4)" },
      { value: "variables_tasks", title: "Задачи на переменные: НП и ЗП (Семинар 4)" },
      { value: "schemes_tasks", title: "Задачи на схемы и планы (Семинары 7 и 9)" },
      { value: "validity_artifacts_tasks", title: "Задачи на артефакты и валидность (Семинар 8)" },
      { value: "campbell_plans", title: "Планы экспериментов по Д. Кэмпбеллу" },
      { value: "gottsdanker_validity", title: "Безупречный эксперимент и валидность" },
      { value: "control_techniques", title: "Способы контроля: балансировка, двойной слепой" },
      { value: "factorial_correlation", title: "Факторные планы и корреляционные исследования" },
      { value: "statistics_methods", title: "Психодиагностика и статистика" },
      { value: "ethics_publication", title: "Этика исследований и публикации (РПО, АНРИ)" },
      { value: "science_methodology", title: "Наука, парадигма и классификации методов" },
      { value: "research_program", title: "Программа исследования, гипотезы и выборка" },
      { value: "observation_method", title: "Метод наблюдения и социометрия (Тема 6)" },
      { value: "matching", title: "Сопоставление (1А 2Б 3В 4Г)" },
      { value: "open_definitions", title: "Открытые вопросы: точные определения (21)" }
    ],
    modes: [
      { value: "exam11", title: "Письменная работа: 2 открытых + 9 тестов", default: true },
      { value: "5", title: "Блиц: 5 вопросов" },
      { value: "10", title: "Марафон: 10 вопросов" },
      { value: "all", title: "Все вопросы пула" }
    ]
  },

  exp_design: {
    id: "exp_design",
    title: "Дизайн экспериментальных исследований",
    iconSvg: ICONS.flask,
    subtitle: "Планы экспериментов, квазиэксперименты, корреляция, валидность, статистика и открытые кейсы",
    footerText: "Дизайн экспериментальных исследований — практикум и контроль знаний",
    questions: (typeof QUESTIONS_EXP_DESIGN_DATA !== 'undefined' ? QUESTIONS_EXP_DESIGN_DATA : []),
    glossary: (typeof GLOSSARY_EXP_DESIGN_DATA !== 'undefined' ? GLOSSARY_EXP_DESIGN_DATA : []),
    cheatSheetTitle: "Опорный конспект раздела",
    cheatSheetItems: [
      {
        term: "эксперимент",
        tag: "Планы",
        title: "Эксперимент / Квази / Корреляция",
        desc: "<strong>Истинный:</strong> манипуляция НП + рандомизация (R). <strong>Квази:</strong> нет рандомизации или субъектная НП. <strong>Корреляция:</strong> все переменные зависимые (ковариация)."
      },
      {
        term: "схема",
        tag: "Схемы",
        title: "Схемы и эталоны Готтсданкера",
        desc: "<strong>Схемы:</strong> межгрупповая, интраиндивидуальная, кроссиндивидуальная. <strong>Эталоны:</strong> безупречный, бесконечный, полного соответствия."
      },
      {
        term: "валидность",
        tag: "Валидность",
        title: "5 видов валидности",
        desc: "Внутренняя (каузальность X->Y), внешняя (обобщение), экологическая (близость к жизни), конструктная (теория), статистических выводов (мощность и допущения)."
      },
      {
        term: "План",
        tag: "Квазиэксперимент",
        title: "Планы Кэмпбелла (1–16)",
        desc: "<strong>Доэксп.:</strong> X O; O1 X O2; X O1 / — O2. <strong>Истинные:</strong> План 4, Соломон (4 группы), только посттест. <strong>Квази:</strong> временные серии, неэквивалентные группы, лоскутный, ex post facto, N=1."
      },
      {
        term: "Корреляционное",
        tag: "Корреляция",
        title: "Корреляционные планы (Сем. 11)",
        desc: "Сравнение групп, одномерное A O1 B O2, попарно эквивалентные группы, многомерное P×O, структурное, лонгитюдное P×O×T. Контроль: контрбалансировка, частная корреляция."
      },
      {
        term: "критерии",
        tag: "Статистика",
        title: "Выбор статистического критерия",
        desc: "<strong>Параметры:</strong> задача, шкала, нормальность, число групп, связность (зависимые/независимые), объем N. <strong>Различия:</strong> t / U / T / H / Фридман. <strong>Связь:</strong> r Пирсона / ρ Спирмена / τ Кендалла."
      }
    ],
    categories: [
      { value: "all", title: "Все темы раздела (106)" },
      { value: "exp_vs_quasi_corr", title: "Эксперимент, квазиэксперимент, корреляция и причинность" },
      { value: "schemes_and_ideal", title: "Схемы (межгр., интра-, кросс-) и эталоны Готтсданкера" },
      { value: "validity_and_control", title: "Валидность, угрозы Кэмпбелла, взаимодействия и контроль" },
      { value: "pre_and_true_plans", title: "Доэкспериментальные и истинные планы (план Соломона)" },
      { value: "quasi_plans_sem10", title: "Квазиэкспериментальные планы (Семинар 10, N=1)" },
      { value: "correlational_plans_sem11", title: "Корреляционные планы и контроль (Семинар 11)" },
      { value: "statistics_selection", title: "Статистика, нормальность и параметры выбора критерия" },
      { value: "matching", title: "Сопоставление (1А 2Б 3В 4Г)" },
      { value: "open_cases_plans", title: "Открытые задачи 1: НП, ЗП и план (8 кейсов)" },
      { value: "open_cases_validity", title: "Открытые задачи 2: Угрозы валидности (7 кейсов)" },
      { value: "open_definitions", title: "Открытые вопросы: ключевые понятия (8 тем)" }
    ],
    modes: [
      { value: "exp_exam", title: "Билет: 9 тестов + 2 кейса", default: true },
      { value: "open_cases_all", title: "Все 15 открытых кейсов" },
      { value: "5", title: "Блиц: 5 вопросов" },
      { value: "10", title: "Марафон: 10 вопросов" },
      { value: "all", title: "Все вопросы пула" }
    ]
  }
};

// ----------------- СОСТОЯНИЕ ПРИЛОЖЕНИЯ -----------------
const QuizState = {
  currentDiscipline: 'psychogenetics',
  allQuestions: [],
  filteredPool: [],
  currentRoundQuestions: [],
  currentIndex: 0,
  score: 0,
  roundSize: 5,
  isAnswered: false,
  userAnswers: [],
  seenQuestionIds: new Set(),
  mistakesPool: [],

  sessionAnsweredCount: 0,
  sessionCorrectCount: 0,
  currentStreak: 0
};

const dom = {
  brandIcon: document.getElementById('brand-icon'),
  appHeading: document.getElementById('app-heading'),
  brandSubtitle: document.getElementById('brand-subtitle'),
  footerCourseTitle: document.getElementById('footer-course-title'),
  discBtnPsychogenetics: document.getElementById('disc-btn-psychogenetics'),
  discBtnPsychogenetics2: document.getElementById('disc-btn-psychogenetics2'),
  discBtnExperimentalDesign: document.getElementById('disc-btn-experimental-design'),
  discBtnExpDesign: document.getElementById('disc-btn-exp-design'),
  discBadgePsychogenetics: document.getElementById('disc-badge-psychogenetics'),
  discBadgePsychogenetics2: document.getElementById('disc-badge-psychogenetics2'),
  discBadgeDesign: document.getElementById('disc-badge-design'),
  discBadgeExpDesign: document.getElementById('disc-badge-exp-design'),

  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  themeIcon: document.getElementById('theme-icon'),
  statsAccVal: document.getElementById('stats-acc-val'),
  statsStreakVal: document.getElementById('stats-streak-val'),

  tabBtnQuiz: document.getElementById('tab-btn-quiz'),
  tabBtnGlossary: document.getElementById('tab-btn-glossary'),
  tabQuizCount: document.getElementById('tab-quiz-count'),
  tabGlossaryCount: document.getElementById('tab-glossary-count'),
  quizView: document.getElementById('quiz-view'),
  glossaryView: document.getElementById('glossary-view'),

  mobileFiltersToggle: document.getElementById('mobile-filters-toggle'),
  mobileFiltersSummary: document.getElementById('mobile-filters-summary'),
  mobileShuffleBtn: document.getElementById('mobile-shuffle-btn'),
  filtersRowPanel: document.getElementById('filters-row-panel'),

  categorySelect: document.getElementById('category-filter-select'),
  typeSelect: document.getElementById('type-filter-select'),
  modeSelect: document.getElementById('quiz-mode-select'),
  quickBlitzBtn: document.getElementById('quick-blitz-btn'),
  poolCounterBadge: document.getElementById('pool-counter-badge'),

  quizCardContainer: document.getElementById('quiz-card-container'),
  questionTypeBadge: document.getElementById('question-type-badge'),
  questionCategoryBadge: document.getElementById('question-category-badge'),
  questionCounterDisplay: document.getElementById('question-counter-display'),
  quizProgressBar: document.getElementById('quiz-progress-bar'),
  questionTitleText: document.getElementById('question-title-text'),
  dynamicQuestionBody: document.getElementById('dynamic-question-body'),
  explanationBoxCard: document.getElementById('explanation-box-card'),
  explanationTextContent: document.getElementById('explanation-text-content'),
  findInGlossaryBtn: document.getElementById('find-in-glossary-btn'),
  skipQuestionBtn: document.getElementById('skip-question-btn'),
  nextQuestionBtn: document.getElementById('next-question-btn'),

  resultScreenContainer: document.getElementById('result-screen-container'),
  scoreRingFill: document.getElementById('score-ring-fill'),
  resultScoreNum: document.getElementById('result-score-num'),
  resultScoreTotal: document.getElementById('result-score-total'),
  resultVerdictTitle: document.getElementById('result-verdict-title'),
  resultVerdictDesc: document.getElementById('result-verdict-desc'),
  resultCategoriesBreakdown: document.getElementById('result-categories-breakdown'),
  retryNewRandomBtn: document.getElementById('retry-new-random-btn'),
  reviewMistakesBtn: document.getElementById('review-mistakes-btn'),
  mistakesCountBadge: document.getElementById('mistakes-count-badge'),
  resetSessionBtn: document.getElementById('reset-session-btn'),
  roundReviewList: document.getElementById('round-review-list'),
  reviewItemsContainer: document.getElementById('review-items-container'),

  cheatSheetTitle: document.getElementById('cheat-sheet-title'),
  cheatSheetGrid: document.getElementById('cheat-sheet-grid'),
  glossarySearchInput: document.getElementById('glossary-search-input'),
  clearSearchBtn: document.getElementById('clear-search-btn'),
  glossaryCategoriesFilter: document.getElementById('glossary-categories-filter'),
  glossaryMatchesCounter: document.getElementById('glossary-matches-counter'),
  glossaryGridContainer: document.getElementById('glossary-grid-container')
};

function init() {
  setupTheme();
  setupEventListeners();
  setupKeyboardShortcuts();

  const savedDiscipline = localStorage.getItem('trainer_active_discipline') || 'psychogenetics';
  switchDiscipline(savedDiscipline);
}

// ----------------- ПЕРЕКЛЮЧЕНИЕ ДИСЦИПЛИН -----------------
function switchDiscipline(disciplineKey) {
  const disc = DISCIPLINES[disciplineKey] || DISCIPLINES.psychogenetics;
  QuizState.currentDiscipline = disc.id;
  localStorage.setItem('trainer_active_discipline', disc.id);

  const btnMap = [
    { el: dom.discBtnPsychogenetics, key: 'psychogenetics' },
    { el: dom.discBtnPsychogenetics2, key: 'psychogenetics2' },
    { el: dom.discBtnExperimentalDesign, key: 'experimental_design' },
    { el: dom.discBtnExpDesign, key: 'exp_design' }
  ];
  btnMap.forEach(({ el, key }) => {
    if (!el) return;
    const isActive = (disc.id === key);
    el.classList.toggle('active', isActive);
    el.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  if (dom.brandIcon) dom.brandIcon.innerHTML = disc.iconSvg;
  if (dom.appHeading) dom.appHeading.textContent = disc.title;
  if (dom.brandSubtitle) dom.brandSubtitle.textContent = disc.subtitle;
  if (dom.footerCourseTitle) dom.footerCourseTitle.textContent = disc.footerText;
  document.title = `${disc.title} — тренажер`;

  if (dom.tabQuizCount) dom.tabQuizCount.textContent = String(disc.questions.length);
  if (dom.tabGlossaryCount) dom.tabGlossaryCount.textContent = String(disc.glossary.length);
  if (dom.discBadgePsychogenetics) dom.discBadgePsychogenetics.textContent = String(DISCIPLINES.psychogenetics.questions.length);
  if (dom.discBadgePsychogenetics2) dom.discBadgePsychogenetics2.textContent = String(DISCIPLINES.psychogenetics2.questions.length);
  if (dom.discBadgeDesign) dom.discBadgeDesign.textContent = String(DISCIPLINES.experimental_design.questions.length);
  if (dom.discBadgeExpDesign) dom.discBadgeExpDesign.textContent = String(DISCIPLINES.exp_design.questions.length);
  if (dom.typeSelect) {
    dom.typeSelect.value = 'all';
    if (dom.typeSelect.options[0]) {
      dom.typeSelect.options[0].textContent = `Все форматы (${disc.questions.length})`;
    }
  }

  QuizState.allQuestions = [...disc.questions];
  QuizState.seenQuestionIds.clear();
  QuizState.mistakesPool = [];

  renderCategorySelectOptions(disc);
  renderModeSelectOptions(disc);
  renderCheatSheet(disc);
  renderGlossaryCategories(disc);
  renderGlossary(disc.glossary);

  filterPool();
  startNewQuizRound();
}

function renderCategorySelectOptions(disc) {
  if (!dom.categorySelect) return;
  dom.categorySelect.innerHTML = '';
  disc.categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat.value;
    opt.textContent = cat.title;
    dom.categorySelect.appendChild(opt);
  });
  dom.categorySelect.value = 'all';
}

function renderModeSelectOptions(disc) {
  if (!dom.modeSelect) return;
  dom.modeSelect.innerHTML = '';
  disc.modes.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m.value;
    opt.textContent = m.title;
    if (m.default) opt.selected = true;
    dom.modeSelect.appendChild(opt);
  });
}

function renderCheatSheet(disc) {
  if (dom.cheatSheetTitle) {
    dom.cheatSheetTitle.textContent = disc.cheatSheetTitle;
  }
  if (!dom.cheatSheetGrid) return;
  dom.cheatSheetGrid.innerHTML = '';

  disc.cheatSheetItems.forEach(item => {
    const box = document.createElement('div');
    box.className = 'cheat-box';
    box.setAttribute('data-term', item.term);
    box.innerHTML = `
      <div class="cheat-box-top">
        <strong>${item.title}</strong>
        <span class="cheat-tag">${item.tag}</span>
      </div>
      <p>${item.desc}</p>
    `;
    box.addEventListener('click', () => {
      switchTab('glossary');
      dom.glossarySearchInput.value = item.term;
      handleGlossarySearch(item.term);
      dom.glossarySearchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    dom.cheatSheetGrid.appendChild(box);
  });
}

function renderGlossaryCategories(disc) {
  if (!dom.glossaryCategoriesFilter) return;
  dom.glossaryCategoriesFilter.innerHTML = '';

  const badges = ['all', ...new Set(disc.glossary.map(g => g.badge).filter(Boolean))];

  badges.forEach((badge, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `gloss-cat-btn ${idx === 0 ? 'active' : ''}`;
    btn.setAttribute('data-cat', badge);
    btn.textContent = (badge === 'all') ? 'Все термины' : badge;
    btn.addEventListener('click', () => {
      dom.glossaryCategoriesFilter.querySelectorAll('.gloss-cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterGlossaryByCategory(badge);
    });
    dom.glossaryCategoriesFilter.appendChild(btn);
  });
}

// ----------------- ТЕМА -----------------
function setupTheme() {
  const savedTheme = localStorage.getItem('psy_quiz_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  dom.themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('psy_quiz_theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  dom.themeIcon.innerHTML = (theme === 'dark') ? ICONS.moon : ICONS.sun;
}

function updateSessionStats(isCorrect) {
  QuizState.sessionAnsweredCount++;
  if (isCorrect) {
    QuizState.sessionCorrectCount++;
    QuizState.currentStreak++;
  } else {
    QuizState.currentStreak = 0;
  }

  const accPercent = Math.round((QuizState.sessionCorrectCount / QuizState.sessionAnsweredCount) * 100);
  dom.statsAccVal.textContent = `${accPercent}%`;
  dom.statsStreakVal.textContent = String(QuizState.currentStreak);
}

// ----------------- СЛУШАТЕЛИ СОБЫТИЙ -----------------
function setupEventListeners() {
  if (dom.discBtnPsychogenetics) {
    dom.discBtnPsychogenetics.addEventListener('click', () => {
      if (QuizState.currentDiscipline !== 'psychogenetics') {
        switchDiscipline('psychogenetics');
      }
    });
  }
  if (dom.discBtnPsychogenetics2) {
    dom.discBtnPsychogenetics2.addEventListener('click', () => {
      if (QuizState.currentDiscipline !== 'psychogenetics2') {
        switchDiscipline('psychogenetics2');
      }
    });
  }
  if (dom.discBtnExperimentalDesign) {
    dom.discBtnExperimentalDesign.addEventListener('click', () => {
      if (QuizState.currentDiscipline !== 'experimental_design') {
        switchDiscipline('experimental_design');
      }
    });
  }
  if (dom.discBtnExpDesign) {
    dom.discBtnExpDesign.addEventListener('click', () => {
      if (QuizState.currentDiscipline !== 'exp_design') {
        switchDiscipline('exp_design');
      }
    });
  }

  dom.tabBtnQuiz.addEventListener('click', () => switchTab('quiz'));
  dom.tabBtnGlossary.addEventListener('click', () => switchTab('glossary'));

  if (dom.mobileFiltersToggle && dom.filtersRowPanel) {
    dom.mobileFiltersToggle.addEventListener('click', () => {
      const isOpen = dom.filtersRowPanel.classList.toggle('is-open');
      dom.mobileFiltersToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  if (dom.mobileShuffleBtn) {
    dom.mobileShuffleBtn.addEventListener('click', () => startNewQuizRound());
  }

  const onFilterChange = () => {
    const isPresetMode = dom.modeSelect && ['exam11', 'exp_exam', 'open_cases_all'].includes(dom.modeSelect.value);
    const hasCustomFilter = (dom.categorySelect.value !== 'all') || (dom.typeSelect && dom.typeSelect.value !== 'all');
    if (isPresetMode && hasCustomFilter) {
      filterPool();
      dom.modeSelect.value = QuizState.filteredPool.length <= 15 ? 'all' : '10';
    }
    filterPool();
    startNewQuizRound();
  };

  dom.categorySelect.addEventListener('change', onFilterChange);
  if (dom.typeSelect) {
    dom.typeSelect.addEventListener('change', onFilterChange);
  }

  dom.modeSelect.addEventListener('change', () => {
    if (['exam11', 'exp_exam', 'open_cases_all'].includes(dom.modeSelect.value)) {
      if (dom.categorySelect) dom.categorySelect.value = 'all';
      if (dom.typeSelect) dom.typeSelect.value = 'all';
    }
    startNewQuizRound();
  });

  dom.quickBlitzBtn.addEventListener('click', () => startNewQuizRound());
  dom.nextQuestionBtn.addEventListener('click', () => onNextQuestion());
  dom.skipQuestionBtn.addEventListener('click', () => onSkipQuestion());
  dom.retryNewRandomBtn.addEventListener('click', () => startNewQuizRound());

  dom.resetSessionBtn.addEventListener('click', () => {
    dom.categorySelect.value = 'all';
    if (dom.typeSelect) dom.typeSelect.value = 'all';
    const disc = DISCIPLINES[QuizState.currentDiscipline];
    const defaultMode = disc.modes.find(m => m.default) || disc.modes[0];
    dom.modeSelect.value = defaultMode.value;
    QuizState.seenQuestionIds.clear();
    filterPool();
    startNewQuizRound();
  });

  dom.reviewMistakesBtn.addEventListener('click', () => startMistakesReviewRound());

  dom.findInGlossaryBtn.addEventListener('click', () => {
    const q = QuizState.currentRoundQuestions[QuizState.currentIndex];
    switchTab('glossary');
    let searchWord = '';
    if (q.canonicalTerm) {
      searchWord = q.canonicalTerm.split('(')[0].trim().split(' ')[0];
    } else if (q.type === 'open' && q.canonicalAnswer) {
      searchWord = q.canonicalAnswer.split(' ')[0];
    } else if (q.type === 'matching' && q.leftItems && q.leftItems.length) {
      searchWord = q.leftItems[0].text.split(' ')[0];
    } else {
      searchWord = q.question.replace(/[«»"]/g, '').split(' ')[0] || '';
    }
    dom.glossarySearchInput.value = searchWord;
    handleGlossarySearch(searchWord);
  });

  dom.glossarySearchInput.addEventListener('input', (e) => {
    handleGlossarySearch(e.target.value);
  });

  dom.clearSearchBtn.addEventListener('click', () => {
    dom.glossarySearchInput.value = '';
    handleGlossarySearch('');
    dom.glossarySearchInput.focus();
  });
}

// ----------------- ГОРЯЧИЕ КЛАВИШИ -----------------
function setupKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    const isInputActive = document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA');
    if (isInputActive && e.key !== 'Escape') {
      return;
    }

    if (dom.quizView.style.display === 'none' || dom.quizCardContainer.style.display === 'none') {
      return;
    }

    const q = QuizState.currentRoundQuestions[QuizState.currentIndex];
    if (!q) return;

    if (QuizState.isAnswered) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        onNextQuestion();
      }
      return;
    }

    if (q.type === 'choice' || !q.type) {
      if (e.key === '1') { e.preventDefault(); selectChoiceOption(0); }
      else if (e.key === '2') { e.preventDefault(); selectChoiceOption(1); }
      else if (e.key === '3') { e.preventDefault(); selectChoiceOption(2); }
      else if (e.key === '4') { e.preventDefault(); selectChoiceOption(3); }
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      onSkipQuestion();
    }
  });
}

function switchTab(tab) {
  if (tab === 'quiz') {
    dom.tabBtnQuiz.classList.add('active');
    dom.tabBtnGlossary.classList.remove('active');
    dom.quizView.style.display = 'block';
    dom.glossaryView.style.display = 'none';
  } else {
    dom.tabBtnQuiz.classList.remove('active');
    dom.tabBtnGlossary.classList.add('active');
    dom.quizView.style.display = 'none';
    dom.glossaryView.style.display = 'block';
  }
}

// ----------------- ЛОГИКА ТЕСТА -----------------
function filterPool() {
  const cat = dom.categorySelect ? dom.categorySelect.value : 'all';
  const typ = dom.typeSelect ? dom.typeSelect.value : 'all';

  QuizState.filteredPool = QuizState.allQuestions.filter(q => {
    const matchCat = (cat === 'all') || (q.category === cat);
    const qType = q.type || 'choice';
    const matchType = (typ === 'all') || (qType === typ);
    return matchCat && matchType;
  });

  if (dom.poolCounterBadge) {
    dom.poolCounterBadge.textContent = `В пуле: ${QuizState.filteredPool.length}`;
  }
  updateMobileFilterSummary();
}

function updateMobileFilterSummary() {
  if (!dom.mobileFiltersSummary) return;
  const activeCount =
    (dom.categorySelect && dom.categorySelect.value !== 'all' ? 1 : 0) +
    (dom.typeSelect && dom.typeSelect.value !== 'all' ? 1 : 0);

  if (activeCount > 0) {
    dom.mobileFiltersSummary.textContent = `Фильтры (${activeCount}) • ${QuizState.filteredPool.length}`;
  } else {
    dom.mobileFiltersSummary.textContent = `Фильтры • ${QuizState.filteredPool.length}`;
  }
}

function startNewQuizRound() {
  filterPool();

  if (QuizState.filteredPool.length === 0) {
    dom.categorySelect.value = 'all';
    if (dom.typeSelect) dom.typeSelect.value = 'all';
    filterPool();
  }

  const modeVal = dom.modeSelect ? dom.modeSelect.value : '5';

  if (modeVal === 'exam11') {
    buildExam11Round();
    return;
  }
  if (modeVal === 'exp_exam') {
    buildExpExamRound();
    return;
  }
  if (modeVal === 'open_cases_all') {
    buildOpenCasesRound();
    return;
  }

  const requestedSize = modeVal === 'all'
    ? QuizState.filteredPool.length
    : parseInt(modeVal, 10);

  let pool = [...QuizState.filteredPool];
  let unseen = pool.filter(q => !QuizState.seenQuestionIds.has(q.id));

  if (unseen.length < requestedSize) {
    pool.forEach(q => QuizState.seenQuestionIds.delete(q.id));
    unseen = [...pool];
  }

  shuffleArray(unseen);

  startRoundWithQuestions(unseen.slice(0, requestedSize));
}

function buildExam11Round() {
  const openPool = QuizState.allQuestions.filter(q => q.type === 'open');
  const scalesPool = QuizState.allQuestions.filter(q => q.category === 'scales_tasks');
  const varsPool = QuizState.allQuestions.filter(q => q.category === 'variables_tasks');
  const otherPool = QuizState.allQuestions.filter(q => q.type !== 'open' && q.category !== 'scales_tasks' && q.category !== 'variables_tasks');

  shuffleArray(openPool);
  shuffleArray(scalesPool);
  shuffleArray(varsPool);
  shuffleArray(otherPool);

  let selectedTests = [
    ...scalesPool.slice(0, 3),
    ...varsPool.slice(0, 3),
    ...otherPool.slice(0, 3)
  ];
  if (selectedTests.length < 9) {
    const remaining = QuizState.allQuestions.filter(q => q.type !== 'open' && !selectedTests.some(t => t.id === q.id));
    shuffleArray(remaining);
    selectedTests = selectedTests.concat(remaining.slice(0, 9 - selectedTests.length));
  }
  shuffleArray(selectedTests);

  startRoundWithQuestions([...openPool.slice(0, 2), ...selectedTests]);
}

function buildExpExamRound() {
  const testPool = QuizState.allQuestions.filter(q => q.type !== 'open');
  const casesPlans = QuizState.allQuestions.filter(q => q.category === 'open_cases_plans');
  const casesValidity = QuizState.allQuestions.filter(q => q.category === 'open_cases_validity');
  const openDefs = QuizState.allQuestions.filter(q => q.category === 'open_definitions');

  shuffleArray(testPool);
  shuffleArray(casesPlans);
  shuffleArray(casesValidity);
  shuffleArray(openDefs);

  const selectedTests = testPool.slice(0, 9);
  const selectedOpen = [
    ...(casesPlans.length ? [casesPlans[0]] : openDefs.slice(0, 1)),
    ...(casesValidity.length ? [casesValidity[0]] : openDefs.slice(1, 2))
  ];

  startRoundWithQuestions([...selectedTests, ...selectedOpen]);
}

function buildOpenCasesRound() {
  const cases = QuizState.allQuestions.filter(
    q => q.category === 'open_cases_plans' || q.category === 'open_cases_validity'
  );
  startRoundWithQuestions([...cases]);
}

function startRoundWithQuestions(questions) {
  QuizState.currentRoundQuestions = questions;
  QuizState.roundSize = questions.length;
  QuizState.currentIndex = 0;
  QuizState.score = 0;
  QuizState.userAnswers = [];
  QuizState.isAnswered = false;

  questions.forEach(q => QuizState.seenQuestionIds.add(q.id));

  dom.quizCardContainer.style.display = 'block';
  dom.resultScreenContainer.style.display = 'none';

  renderCurrentQuestion();
}

function startMistakesReviewRound() {
  if (!QuizState.mistakesPool.length) return;
  startRoundWithQuestions([...QuizState.mistakesPool]);
}

function renderCurrentQuestion() {
  QuizState.isAnswered = false;
  const q = QuizState.currentRoundQuestions[QuizState.currentIndex];
  if (!q) return;
  const qType = q.type || 'choice';

  if (dom.questionTypeBadge) {
    const labelEl = dom.questionTypeBadge.querySelector('.tag-label');
    dom.questionTypeBadge.classList.remove('is-open', 'is-matching');
    if (qType === 'matching') {
      dom.questionTypeBadge.classList.add('is-matching');
      if (labelEl) labelEl.textContent = 'Сопоставление';
    } else if (qType === 'open') {
      dom.questionTypeBadge.classList.add('is-open');
      if (labelEl) labelEl.textContent = q.multiline ? 'Открытая задача' : 'Открытый ответ';
    } else {
      if (labelEl) labelEl.textContent = 'Выбор ответа';
    }
  }

  dom.questionCategoryBadge.textContent = q.categoryTitle || 'Вопрос курса';
  dom.questionCounterDisplay.textContent = `${QuizState.currentIndex + 1} / ${QuizState.roundSize}`;

  const progressPercent = ((QuizState.currentIndex + 1) / QuizState.roundSize) * 100;
  dom.quizProgressBar.style.width = `${progressPercent}%`;

  dom.questionTitleText.textContent = q.question;
  dom.dynamicQuestionBody.innerHTML = '';

  if (qType === 'choice') {
    renderChoiceQuestion(q);
  } else if (qType === 'open') {
    renderOpenQuestion(q);
  } else if (qType === 'matching') {
    renderMatchingQuestion(q);
  }

  dom.explanationBoxCard.style.display = 'none';
  dom.nextQuestionBtn.style.display = 'none';
  dom.skipQuestionBtn.style.display = 'inline-flex';
}

// 1. Множественный выбор (с динамическим перемешиванием вариантов)
function renderChoiceQuestion(q) {
  const container = document.createElement('div');
  container.className = 'options-list';
  const letters = ['A', 'B', 'C', 'D'];

  const displayedIndices = q.options.map((_, i) => i);
  shuffleArray(displayedIndices);
  q._displayedIndices = displayedIndices;

  displayedIndices.forEach((originalIdx, displayedIdx) => {
    const optText = q.options[originalIdx];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.id = `option-btn-${displayedIdx}`;
    btn.innerHTML = `
      <span class="option-marker">${letters[displayedIdx]}</span>
      <span class="option-text">${optText}</span>
      <kbd class="option-kbd">${displayedIdx + 1}</kbd>
    `;
    btn.addEventListener('click', () => selectChoiceOption(displayedIdx));
    container.appendChild(btn);
  });

  dom.dynamicQuestionBody.appendChild(container);
}

function selectChoiceOption(selectedDisplayedIdx) {
  if (QuizState.isAnswered) return;
  QuizState.isAnswered = true;

  const q = QuizState.currentRoundQuestions[QuizState.currentIndex];
  const displayedIndices = q._displayedIndices || q.options.map((_, i) => i);
  const chosenOriginalIdx = displayedIndices[selectedDisplayedIdx];
  const isCorrect = (chosenOriginalIdx === q.correct);
  const correctDisplayedIdx = displayedIndices.indexOf(q.correct);

  if (isCorrect) {
    QuizState.score++;
  } else {
    if (!QuizState.mistakesPool.some(item => item.id === q.id)) {
      QuizState.mistakesPool.push(q);
    }
  }

  updateSessionStats(isCorrect);

  QuizState.userAnswers.push({
    question: q,
    type: 'choice',
    selectedIdx: chosenOriginalIdx,
    selectedText: q.options[chosenOriginalIdx],
    correctText: q.options[q.correct],
    isCorrect: isCorrect
  });

  const buttons = dom.dynamicQuestionBody.querySelectorAll('.option-btn');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correctDisplayedIdx) {
      btn.classList.add('correct');
    }
    if (idx === selectedDisplayedIdx && !isCorrect) {
      btn.classList.add('wrong');
    }
  });

  revealAnswerExplanation(q);
}

// 2. Открытый ответ (однострочный для терминов и многострочный для кейсов)
function renderOpenQuestion(q) {
  const wrapper = document.createElement('div');
  wrapper.className = 'open-question-wrapper';

  let hintText = '';
  if (q.canonicalTerm) {
    hintText = q.canonicalTerm;
  } else if (q.hint) {
    hintText = q.hint;
  } else {
    const canon = q.canonicalAnswer || (q.acceptedAnswers ? q.acceptedAnswers[0] : '');
    if (canon.length > 25) {
      const words = canon.split(' ').slice(0, 3).join(' ');
      hintText = `${words} ...`;
    } else {
      const firstLetter = canon.charAt(0).toUpperCase();
      hintText = `${firstLetter}... (${canon.length} симв.)`;
    }
  }

  if (q.multiline) {
    wrapper.innerHTML = `
      <div class="open-input-group is-multiline">
        <textarea
          id="open-text-input"
          class="open-textarea-input"
          rows="4"
          placeholder="Сформулируйте ответ по критериям (Ctrl+Enter для проверки)"
        ></textarea>
        <div class="open-input-actions">
          <button id="toggle-hint-btn" class="hint-toggle-btn" type="button">
            <span class="icon-slot" aria-hidden="true">${ICONS.bulb}</span>
            <span>Подсказка</span>
          </button>
          <button id="submit-open-btn" class="btn-primary" type="button">Проверить ответ</button>
        </div>
      </div>
      <div class="open-hint-row">
        <span id="hint-display-box" class="hint-text-box" style="display: none;">${hintText}</span>
      </div>
      <div id="open-feedback-msg" class="open-feedback-badge"></div>
      <div id="self-grade-box" class="self-grade-container" style="display: none;">
        <span class="self-grade-label">Сверьте свой разбор с критериями ниже. Если ключевые элементы указаны верно:</span>
        <button id="self-grade-credit-btn" class="self-grade-btn" type="button">
          ${ICONS.check}
          <span>Засчитать как верный ответ (+1)</span>
        </button>
      </div>
    `;
  } else {
    wrapper.innerHTML = `
      <div class="open-input-group">
        <input
          type="text"
          id="open-text-input"
          class="open-text-input"
          placeholder="Введите ответ"
          autocomplete="off"
        >
        <button id="submit-open-btn" class="btn-primary" type="button">Ответить</button>
      </div>
      <div class="open-hint-row">
        <button id="toggle-hint-btn" class="hint-toggle-btn" type="button">
          <span class="icon-slot" aria-hidden="true">${ICONS.bulb}</span>
          <span>Подсказка</span>
        </button>
        <span id="hint-display-box" class="hint-text-box" style="display: none;">${hintText}</span>
      </div>
      <div id="open-feedback-msg" class="open-feedback-badge"></div>
      <div id="self-grade-box" class="self-grade-container" style="display: none;">
        <span class="self-grade-label">Если суть и ключевые свойства названы верно, ответ можно засчитать:</span>
        <button id="self-grade-credit-btn" class="self-grade-btn" type="button">
          ${ICONS.check}
          <span>Засчитать как верный ответ (+1)</span>
        </button>
      </div>
    `;
  }

  dom.dynamicQuestionBody.appendChild(wrapper);

  const input = wrapper.querySelector('#open-text-input');
  const submitBtn = wrapper.querySelector('#submit-open-btn');
  const hintBtn = wrapper.querySelector('#toggle-hint-btn');
  const hintBox = wrapper.querySelector('#hint-display-box');

  if (window.innerWidth > 640) {
    setTimeout(() => input.focus(), 60);
  }

  hintBtn.addEventListener('click', () => {
    hintBox.style.display = hintBox.style.display === 'none' ? 'inline-block' : 'none';
  });

  submitBtn.addEventListener('click', () => handleOpenSubmit(input, wrapper, submitBtn));
  input.addEventListener('keydown', (e) => {
    if (q.multiline) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleOpenSubmit(input, wrapper, submitBtn);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleOpenSubmit(input, wrapper, submitBtn);
    }
  });
}

function handleOpenSubmit(input, wrapper, submitBtn) {
  if (QuizState.isAnswered) return;
  const rawVal = input.value.trim();
  if (!rawVal) {
    input.focus();
    return;
  }

  QuizState.isAnswered = true;
  input.disabled = true;
  if (submitBtn) submitBtn.disabled = true;

  const q = QuizState.currentRoundQuestions[QuizState.currentIndex];
  const cleanInput = cleanAnswerString(rawVal);

  let isCorrect = false;
  if (q.matchAllGroups && Array.isArray(q.matchAllGroups)) {
    const matchedGroups = q.matchAllGroups.filter(group =>
      group.some(stem => cleanInput.includes(cleanAnswerString(stem)))
    ).length;
    isCorrect = matchedGroups === q.matchAllGroups.length;
  } else if (q.acceptedAnswers && q.acceptedAnswers.length) {
    isCorrect = q.acceptedAnswers.some(ans => {
      const cleanA = cleanAnswerString(ans);
      return cleanInput === cleanA ||
             (cleanInput.length >= 4 && cleanInput.includes(cleanA)) ||
             (cleanA.length >= 4 && cleanA.includes(cleanInput));
    });
  }

  const feedbackMsg = wrapper.querySelector('#open-feedback-msg');
  const selfGradeBox = wrapper.querySelector('#self-grade-box');
  const selfGradeBtn = wrapper.querySelector('#self-grade-credit-btn');

  if (isCorrect) {
    QuizState.score++;
    input.classList.add('correct');
    feedbackMsg.innerHTML = `<span style="color: var(--positive);">Ключевые элементы ответа распознаны верно.</span>`;
  } else {
    input.classList.add('wrong');
    feedbackMsg.innerHTML = `<span style="color: var(--negative);">Сверьте формулировку с эталонным разбором ниже.</span>`;
    if (!QuizState.mistakesPool.some(item => item.id === q.id)) {
      QuizState.mistakesPool.push(q);
    }
    if (selfGradeBox && selfGradeBtn) {
      selfGradeBox.style.display = 'flex';
      selfGradeBtn.addEventListener('click', () => {
        QuizState.score++;
        input.classList.remove('wrong');
        input.classList.add('correct');
        feedbackMsg.innerHTML = `<span style="color: var(--positive);">Ответ засчитан при самопроверке.</span>`;
        selfGradeBtn.disabled = true;
        selfGradeBtn.textContent = 'Зачтено';
        QuizState.sessionCorrectCount++;
        QuizState.currentStreak++;
        const acc = Math.round((QuizState.sessionCorrectCount / QuizState.sessionAnsweredCount) * 100);
        dom.statsAccVal.textContent = `${acc}%`;
        dom.statsStreakVal.textContent = String(QuizState.currentStreak);
        QuizState.mistakesPool = QuizState.mistakesPool.filter(item => item.id !== q.id);
        const ansRecord = QuizState.userAnswers.find(a => a.question.id === q.id);
        if (ansRecord) ansRecord.isCorrect = true;
      });
    }
  }

  updateSessionStats(isCorrect);

  QuizState.userAnswers.push({
    question: q,
    type: 'open',
    userText: rawVal,
    isCorrect: isCorrect,
    canonicalAnswer: q.canonicalAnswer
  });

  revealAnswerExplanation(q);
}

// 3. Вопрос на соответствие (1А 2Б 3В 4Г)
function renderMatchingQuestion(q) {
  const wrapper = document.createElement('div');
  wrapper.className = 'matching-wrapper';

  const selectedMatches = {};
  q.leftItems.forEach(item => {
    selectedMatches[item.id] = null;
  });

  const displayedRightItems = [...q.rightItems];
  shuffleArray(displayedRightItems);

  wrapper.innerHTML = `
    <div class="matching-columns-container">
      <div class="matching-col">
        <div class="matching-col-header">Термины и понятия</div>
        ${q.leftItems.map(item => `
          <div class="matching-item-card" data-card-left="${item.id}">
            <strong>${item.id}.</strong> <span>${item.text}</span>
          </div>
        `).join('')}
      </div>
      <div class="matching-col">
        <div class="matching-col-header">Определения (перемешаны)</div>
        ${displayedRightItems.map(item => `
          <div class="matching-item-card" data-card-right="${item.id}">
            <strong>${item.id}.</strong> <span>${item.text}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="matching-slots-bar">
      <div class="matching-slots-header">
        <span>Сопоставьте пункты</span>
        <span id="current-matching-preview">${q.leftItems.map(i => `${i.id}?`).join(' ')}</span>
      </div>
      <div class="matching-slots-grid">
        ${q.leftItems.map(item => `
          <div class="matching-slot-row" data-left-id="${item.id}">
            <span class="matching-slot-label">${item.id}</span>
            <div class="matching-chip-group">
              ${q.rightItems.map(right => `
                <button type="button" class="matching-chip-btn" data-left-id="${item.id}" data-right-id="${right.id}">${right.id}</button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="matching-submit-row">
        <button id="submit-matching-btn" class="btn-primary" type="button">
          Проверить сопоставление
        </button>
      </div>
    </div>
  `;

  dom.dynamicQuestionBody.appendChild(wrapper);

  const previewEl = wrapper.querySelector('#current-matching-preview');
  const chipButtons = wrapper.querySelectorAll('.matching-chip-btn');
  const submitBtn = wrapper.querySelector('#submit-matching-btn');

  chipButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (QuizState.isAnswered) return;
      const leftId = btn.getAttribute('data-left-id');
      const rightId = btn.getAttribute('data-right-id');

      wrapper.querySelectorAll(`.matching-chip-btn[data-left-id="${leftId}"]`).forEach(b => {
        b.classList.remove('selected');
      });

      btn.classList.add('selected');
      selectedMatches[leftId] = rightId;

      previewEl.textContent = q.leftItems.map(item => `${item.id}${selectedMatches[item.id] || '?'}`).join(' ');
    });
  });

  submitBtn.addEventListener('click', () => {
    if (QuizState.isAnswered) return;

    const unpicked = q.leftItems.filter(item => !selectedMatches[item.id]);
    if (unpicked.length > 0) {
      previewEl.innerHTML = `<span style="color: var(--amber);">Выберите пару для: ${unpicked.map(u => u.id).join(', ')}</span>`;
      return;
    }

    QuizState.isAnswered = true;
    submitBtn.disabled = true;

    let allCorrect = true;
    q.leftItems.forEach(item => {
      const userChoice = selectedMatches[item.id];
      const correctChoice = q.correctMatch[item.id];
      const rowChips = wrapper.querySelectorAll(`.matching-chip-btn[data-left-id="${item.id}"]`);

      rowChips.forEach(b => {
        b.disabled = true;
        const bRight = b.getAttribute('data-right-id');
        if (bRight === correctChoice) b.classList.add('correct-chip');
        if (bRight === userChoice && userChoice !== correctChoice) b.classList.add('wrong-chip');
      });

      if (userChoice !== correctChoice) allCorrect = false;
    });

    const userMatchStr = q.leftItems.map(item => `${item.id}${selectedMatches[item.id]}`).join(' ');
    previewEl.innerHTML = allCorrect
      ? `<span style="color: var(--positive);">Верно: ${q.correctDisplay}</span>`
      : `<span style="color: var(--negative);">Ответ: ${userMatchStr}. Верно: ${q.correctDisplay}</span>`;

    if (allCorrect) {
      QuizState.score++;
    } else {
      if (!QuizState.mistakesPool.some(item => item.id === q.id)) {
        QuizState.mistakesPool.push(q);
      }
    }

    updateSessionStats(allCorrect);

    QuizState.userAnswers.push({
      question: q,
      type: 'matching',
      userMatches: userMatchStr,
      correctDisplay: q.correctDisplay,
      isCorrect: allCorrect
    });

    revealAnswerExplanation(q);
  });
}

function revealAnswerExplanation(q) {
  dom.explanationTextContent.innerHTML = '';

  const textNode = document.createElement('div');
  textNode.textContent = q.explanation;
  dom.explanationTextContent.appendChild(textNode);

  if (q.keyCharacteristics && q.keyCharacteristics.length > 0) {
    const rubric = document.createElement('div');
    rubric.className = 'rubric-list';
    const title = document.createElement('div');
    title.className = 'rubric-title';
    title.textContent = 'Критерии проверки ответа';
    rubric.appendChild(title);

    q.keyCharacteristics.forEach(pt => {
      const item = document.createElement('div');
      item.className = 'rubric-item';
      item.textContent = pt;
      rubric.appendChild(item);
    });
    dom.explanationTextContent.appendChild(rubric);
  }

  dom.explanationBoxCard.style.display = 'block';
  dom.skipQuestionBtn.style.display = 'none';
  dom.nextQuestionBtn.style.display = 'inline-flex';
  dom.nextQuestionBtn.innerHTML = (QuizState.currentIndex + 1 >= QuizState.roundSize)
    ? '<span>Завершить раунд</span> <kbd class="kbd-hint">Enter</kbd>'
    : '<span>Следующий вопрос</span> <kbd class="kbd-hint">Enter</kbd>';
}

function onSkipQuestion() {
  if (QuizState.isAnswered) return;
  const q = QuizState.currentRoundQuestions[QuizState.currentIndex];

  if (!QuizState.mistakesPool.some(item => item.id === q.id)) {
    QuizState.mistakesPool.push(q);
  }

  updateSessionStats(false);

  QuizState.userAnswers.push({
    question: q,
    type: q.type || 'choice',
    skipped: true,
    isCorrect: false
  });

  onNextQuestion();
}

function onNextQuestion() {
  if (QuizState.currentIndex + 1 < QuizState.roundSize) {
    QuizState.currentIndex++;
    renderCurrentQuestion();
  } else {
    finishQuizRound();
  }
}

function finishQuizRound() {
  dom.quizCardContainer.style.display = 'none';
  dom.resultScreenContainer.style.display = 'block';

  const total = QuizState.roundSize || 1;
  const score = QuizState.score;
  const percent = Math.round((score / total) * 100);

  dom.resultScoreNum.textContent = String(score);
  dom.resultScoreTotal.textContent = `из ${total}`;

  const circumference = 314;
  const offset = circumference - (circumference * percent / 100);
  dom.scoreRingFill.style.strokeDashoffset = offset;

  if (percent >= 80) {
    dom.scoreRingFill.style.stroke = 'var(--positive)';
  } else if (percent >= 60) {
    dom.scoreRingFill.style.stroke = 'var(--accent)';
  } else {
    dom.scoreRingFill.style.stroke = 'var(--negative)';
  }

  if (percent === 100) {
    dom.resultVerdictTitle.textContent = 'Максимальный результат (100%)';
    dom.resultVerdictDesc.textContent = 'Все задания раунда выполнены точно и без пропусков.';
  } else if (percent >= 80) {
    dom.resultVerdictTitle.textContent = 'Высокий результат';
    dom.resultVerdictDesc.textContent = 'Уверенное владение понятиями, планами и критериями курса.';
  } else if (percent >= 60) {
    dom.resultVerdictTitle.textContent = 'Хорошая основа';
    dom.resultVerdictDesc.textContent = 'Материал в целом усвоен; проверьте ошибочные задания ниже.';
  } else {
    dom.resultVerdictTitle.textContent = 'Требуется повторение';
    dom.resultVerdictDesc.textContent = 'Обратитесь к разделу «Справочник» и разберите ошибки.';
  }

  renderCategoryBreakdown();

  const wrongAnswersCount = QuizState.userAnswers.filter(a => !a.isCorrect).length;
  if (wrongAnswersCount > 0 && QuizState.mistakesPool.length > 0) {
    dom.reviewMistakesBtn.style.display = 'inline-flex';
    dom.mistakesCountBadge.textContent = String(QuizState.mistakesPool.length);
  } else {
    dom.reviewMistakesBtn.style.display = 'none';
  }

  renderRoundReview();
}

function renderCategoryBreakdown() {
  dom.resultCategoriesBreakdown.innerHTML = '';
  const catStats = {};

  QuizState.userAnswers.forEach(ans => {
    const cat = ans.question.categoryTitle || 'Общее';
    if (!catStats[cat]) catStats[cat] = { total: 0, correct: 0 };
    catStats[cat].total++;
    if (ans.isCorrect) catStats[cat].correct++;
  });

  Object.keys(catStats).forEach(cat => {
    const s = catStats[cat];
    const pct = Math.round((s.correct / s.total) * 100);
    const row = document.createElement('div');
    row.className = 'cat-breakdown-row';
    const colorStyle = pct >= 80 ? 'color: var(--positive);' : (pct >= 50 ? 'color: var(--accent-ink);' : 'color: var(--negative);');
    row.innerHTML = `<span class="cat-breakdown-name">${cat}</span><span class="cat-breakdown-val tabular" style="${colorStyle}">${s.correct}/${s.total} (${pct}%)</span>`;
    dom.resultCategoriesBreakdown.appendChild(row);
  });
}

function renderRoundReview() {
  dom.reviewItemsContainer.innerHTML = '';

  QuizState.userAnswers.forEach((ans, idx) => {
    const q = ans.question;
    const item = document.createElement('div');
    item.className = `review-item ${ans.isCorrect ? 'is-correct' : 'is-wrong'}`;

    const statusBadge = ans.isCorrect
      ? '<span style="color: var(--positive);">Верно</span>'
      : '<span style="color: var(--negative);">Ошибка</span>';

    let userAnsHtml = '';
    let correctAnsHtml = '';

    if (ans.type === 'open') {
      const userText = ans.skipped ? 'Пропущен' : (ans.userText || '—');
      userAnsHtml = `<div class="review-ans-row review-ans-user"><strong>Ваш ответ:</strong> ${userText}</div>`;
      correctAnsHtml = `<div class="review-ans-row review-ans-correct"><strong>Эталон:</strong> ${q.canonicalAnswer}</div>`;
    } else if (ans.type === 'matching') {
      const userText = ans.skipped ? 'Пропущен' : (ans.userMatches || '—');
      userAnsHtml = `<div class="review-ans-row review-ans-user"><strong>Ваше сопоставление:</strong> ${userText}</div>`;
      correctAnsHtml = `<div class="review-ans-row review-ans-correct"><strong>Верное соответствие:</strong> ${q.correctDisplay}</div>`;
    } else {
      const userText = ans.skipped ? 'Пропущен' : (ans.selectedText || (ans.selectedIdx !== null && ans.selectedIdx !== undefined ? q.options[ans.selectedIdx] : '—'));
      const correctText = ans.correctText || q.options[q.correct];
      userAnsHtml = `<div class="review-ans-row review-ans-user"><strong>Ваш ответ:</strong> ${userText}</div>`;
      correctAnsHtml = `<div class="review-ans-row review-ans-correct"><strong>Верный ответ:</strong> ${correctText}</div>`;
    }

    item.innerHTML = `
      <div class="review-item-header">
        <span class="tabular">Задание ${idx + 1} — ${q.categoryTitle}</span>
        ${statusBadge}
      </div>
      <div class="review-q-text"></div>
      ${!ans.isCorrect ? userAnsHtml : ''}
      ${correctAnsHtml}
      <div class="review-exp"></div>
    `;
    item.querySelector('.review-q-text').textContent = q.question;
    item.querySelector('.review-exp').textContent = `Пояснение: ${q.explanation}`;

    dom.reviewItemsContainer.appendChild(item);
  });
}

// ----------------- СПРАВОЧНИК / ГЛОССАРИЙ -----------------
function renderGlossary(termsList) {
  dom.glossaryGridContainer.innerHTML = '';
  dom.glossaryMatchesCounter.textContent = `Найдено терминов: ${termsList.length}`;

  if (termsList.length === 0) {
    dom.glossaryGridContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 32px;">
        Термины по запросу не найдены.
      </div>
    `;
    return;
  }

  termsList.forEach(item => {
    const card = document.createElement('div');
    card.className = 'glossary-card';
    card.innerHTML = `
      <div class="glossary-term">
        <span class="glossary-term-name">${item.term}</span>
        <span class="glossary-badge">${item.badge}</span>
      </div>
      <div class="glossary-desc">${item.desc || item.definition || ''}</div>
    `;
    dom.glossaryGridContainer.appendChild(card);
  });
}

function handleGlossarySearch(query) {
  const cleanQ = query.toLowerCase().trim();
  dom.clearSearchBtn.style.display = cleanQ ? 'flex' : 'none';

  const disc = DISCIPLINES[QuizState.currentDiscipline];
  const activeCatBtn = dom.glossaryCategoriesFilter ? dom.glossaryCategoriesFilter.querySelector('.gloss-cat-btn.active') : null;
  const activeCat = activeCatBtn ? activeCatBtn.getAttribute('data-cat') : 'all';

  const filtered = disc.glossary.filter(item => {
    const desc = (item.desc || item.definition || '').toLowerCase();
    const matchCat = (activeCat === 'all') || (item.badge === activeCat);
    const matchText = item.term.toLowerCase().includes(cleanQ) || desc.includes(cleanQ);
    return matchCat && matchText;
  });

  renderGlossary(filtered);
}

function filterGlossaryByCategory(category) {
  const searchVal = dom.glossarySearchInput.value.toLowerCase().trim();
  const disc = DISCIPLINES[QuizState.currentDiscipline];
  const filtered = disc.glossary.filter(item => {
    const desc = (item.desc || item.definition || '').toLowerCase();
    const matchCat = (category === 'all') || (item.badge === category);
    const matchText = !searchVal || item.term.toLowerCase().includes(searchVal) || desc.includes(searchVal);
    return matchCat && matchText;
  });
  renderGlossary(filtered);
}

function cleanAnswerString(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»"]/g, '')
    .replace(/\s+/g, ' ');
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

document.addEventListener('DOMContentLoaded', init);
