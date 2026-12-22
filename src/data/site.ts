export type Lang = 'ru' | 'en'

type Localized<T> = Record<Lang, T>

export interface Translation {
  meta: { title: string; description: string }
  status: string
  city: string
  about: { prefix: string; name: string; role: string; past: string; open: string }
  actions: { call: string; mail: string }
  testimonialsTitle: string
  worksTitle: string
  servicesTitle: string
  services: { name: string; desc: string }[]
  cta: string
  labels: { about: string; details: string; role: string; client: string; with: string; year: string; type: string; elsewhere: string; live: string; case: string }
  cases: Record<string, { title: string; about: string[]; role: string; client?: string; with?: string; year?: string; type?: string; live?: { label: string; url: string }; shots?: string[] }>
  blog: { title: string; intro: string; all: string; read: string; min: string; empty: string; coming: string }
  nav: { cases: string; blog: string; home: string; back: string; more: string }
}

export const t: Record<Lang, Translation> = {
  ru: {
    meta: { title: 'Керим Новрузов — продуктовый дизайнер', description: 'Портфолио продуктового дизайнера Керима Новрузова: кейсы, статьи и UX/UI.' },
    status: 'Открыт к работе',
    city: 'Казань',
    about: {
      prefix: 'Меня зовут',
      name: 'Керим Новрузов',
      role: 'продуктовый дизайнер и разработчик',
      past: 'Ранее работал с',
      open: 'Открыт к фриланс-проектам и частичной занятости. Если хотите улучшить свой цифровой продукт — давайте поговорим.',
    },
    actions: { call: 'Связаться', mail: 'Написать письмо' },
    testimonialsTitle: 'Отзывы',
    worksTitle: 'Работы',
    servicesTitle: 'Услуги',
    services: [
      { name: 'Веб-дизайн', desc: 'Интерфейсы, которые быстро читаются и подталкивают к следующему шагу.' },
      { name: 'Бренд-дизайн', desc: 'Айдентика, типографика и цвет, которые работают везде.' },
      { name: 'Разработка', desc: 'HTML, CSS и JavaScript там, где конструктора недостаточно.' },
      { name: 'Дизайн-системы', desc: 'Токены и компоненты, которые синхронизируют дизайн и код.' },
    ],
    cta: 'Связаться',
    labels: {
      about: 'О проекте', details: 'Детали', role: 'Роль', client: 'Клиент', with: 'С',
      year: 'Год', type: 'Тип', elsewhere: 'Где ещё', live: 'Сайт', case: 'Открыть кейс',
    },
    cases: {
      'museum-villa': {
        title: 'Museum Villa',
        about: ['Сайт музея, где типографика задаёт характер, а программа и информация для посетителей остаются легко доступными на телефоне.'],
        role: 'Дизайн и разработка', year: '2025',
      },
      'mollie-hive': {
        title: 'Mollie X Hive',
        about: ['Сайт события Hive — витрина ecommerce, где агентства представляют свои лучшие работы на Magento.', 'Одна страница ведёт от поиска пчелиных сот до формы заявки, расписания, категорий, жюри и FAQ.'],
        role: 'Веб-дизайн и разработка', with: 'Команда дизайнеров Mollie', year: '2025',
        live: { label: 'mollie.com/hive', url: 'https://www.mollie.com/hive' },
      },
      'ai-at-mollie': {
        title: 'AI at Mollie',
        about: ['Манифест Mollie об ИИ: как компания работает с искусственным интеллектом, рассказанный через цифры и продукт, а не длинные тексты.'],
        role: 'Разработка', client: 'Mollie', year: '2025',
      },
      letters: {
        title: 'Letters',
        about: ['Сайт австралийского приложения, которое превращает консультации и диктовку в персонализированные медицинские письма.', 'Почти каждый раздел — анимированный прототип продукта: интерфейс показывает себя в деле, а не в скриншотах.'],
        role: 'Разработка', client: 'Letters', year: '2025',
        live: { label: 'letters.app', url: 'https://letters.app/' },
      },
      elvex: {
        title: 'Elvex',
        about: ['Маркетинговый сайт Elvex. Сдержанная светлая композиция позволяет экранам продукта говорить самим за себя.'],
        role: 'Дизайн и разработка', client: 'Elvex',
      },
      itgwo: {
        title: 'ITGWO',
        about: ['Сайт независимого музыкального и художественного фестиваля на острове Влиланд: афиша, программа, практическая информация и магазин.', 'Программа, новости и пресса живут в CMS, чтобы команда сама публиковала материалы.'],
        role: 'Дизайн и разработка', client: 'Into The Great Wide Open', year: '2024',
        live: { label: 'intothegreatwideopen.nl', url: 'https://intothegreatwideopen.nl/' },
      },
      'agency-template': {
        title: 'Agency Template',
        about: ['Второй шаблон во Framer. Запуск прошёл почти незаметно, поэтому я использовал долгое время на проверке, чтобы перестроить его по отзывам пользователей и перезапустить с новым промо-роликом.'],
        role: 'Шаблон Framer', type: 'Шаблон Framer', year: '2026',
      },
      moda: {
        title: 'MODA',
        about: ['Новый проект с нью-йоркской студией Red Antler, сделанный на рубеже 2025 и 2026 годов.'],
        role: 'Дизайн и разработка', with: 'Red Antler', year: '2026',
      },
    },
    blog: {
      title: 'Статьи', intro: 'Заметки о продуктовом дизайне, UX/UI и дизайн-системах.',
      all: 'Все статьи', read: 'Читать', min: 'мин', empty: 'Пока здесь пусто — статьи скоро появятся.',
      coming: 'Скоро',
    },
    nav: { cases: 'Кейсы', blog: 'Статьи', home: 'Главная', back: 'Назад', more: 'Дальше' },
  },
  en: {
    meta: { title: 'Kerim Novruzov — Product Designer', description: 'Portfolio of product designer Kerim Novruzov: case studies, articles and UX/UI.' },
    status: 'Open for work',
    city: 'Kazan',
    about: {
      prefix: 'My name is',
      name: 'Kerim Novruzov',
      role: 'a product designer and developer',
      past: 'I previously worked with',
      open: "Open to freelance projects and part-time opportunities. If you're looking to level up your digital product, let's talk.",
    },
    actions: { call: 'Book a call', mail: 'Send a mail' },
    testimonialsTitle: 'Testimonials',
    worksTitle: 'Works',
    servicesTitle: 'Services',
    services: [
      { name: 'Web design', desc: 'Layouts that read fast and make the next step obvious.' },
      { name: 'Brand design', desc: 'Identity, type and colour that hold together everywhere.' },
      { name: 'Code development', desc: 'Custom HTML, CSS and JavaScript for when a builder is not enough.' },
      { name: 'Design systems', desc: 'Tokens and components that keep design and code in sync.' },
    ],
    cta: 'Book a call',
    labels: {
      about: 'About', details: 'Details', role: 'Role', client: 'Client', with: 'With',
      year: 'Year', type: 'Type', elsewhere: 'Elsewhere', live: 'Live site', case: 'Open case',
    },
    cases: {
      'museum-villa': {
        title: 'Museum Villa',
        about: ['A museum site where the typographic identity carries the page, with programme and visitor information kept quick to scan on a phone.'],
        role: 'Design & development', year: '2025',
      },
      'mollie-hive': {
        title: 'Mollie X Hive',
        about: ['Event site for Hive, the ecommerce showcase Mollie co-hosts with Hyvä, where agencies pitch their best Magento work.', 'One page carries the whole event, from the honeycomb hero to the entry form, schedule, categories, jury and FAQ.'],
        role: 'Web design & development', with: 'Mollie design team', year: '2025',
        live: { label: 'mollie.com/hive', url: 'https://www.mollie.com/hive' },
      },
      'ai-at-mollie': {
        title: 'AI at Mollie',
        about: ["Mollie's AI manifesto: how the company works with AI, told through figures and product rather than long copy."],
        role: 'Development', client: 'Mollie', year: '2025',
      },
      letters: {
        title: 'Letters',
        about: ['Development for Letters, an Australian app that turns consultations and dictations into personalised medical letters.', 'Almost every section is an animated product mockup — the interface demonstrates itself instead of using screenshots.'],
        role: 'Development', client: 'Letters', year: '2025',
        live: { label: 'letters.app', url: 'https://letters.app/' },
      },
      elvex: {
        title: 'Elvex',
        about: ['A marketing site for Elvex. A restrained, mostly white layout lets the product screens lead.'],
        role: 'Design & development', client: 'Elvex',
      },
      itgwo: {
        title: 'ITGWO',
        about: ['Built for Into The Great Wide Open, the independent music and arts festival on Vlieland. The site carries the festival through the whole year.', 'The programme, news and press live in the CMS, so the team can publish acts and stories themselves.'],
        role: 'Design & development', client: 'Into The Great Wide Open', year: '2024',
        live: { label: 'intothegreatwideopen.nl', url: 'https://intothegreatwideopen.nl/' },
      },
      'agency-template': {
        title: 'Agency Template',
        about: ['My second Framer template. It launched to almost nothing, so I used the long review window to rebuild it around user feedback and relaunched it with a new promo film.'],
        role: 'Framer template', type: 'Framer template', year: '2026',
      },
      moda: {
        title: 'MODA',
        about: ['A new project with Red Antler, the New York studio, made over the turn of 2025 into 2026.'],
        role: 'Design & development', with: 'Red Antler', year: '2026',
      },
    },
    blog: {
      title: 'Articles', intro: 'Notes on product design, UX/UI and design systems.',
      all: 'All articles', read: 'Read', min: 'min', empty: 'Nothing here yet — articles are coming soon.',
      coming: 'Soon',
    },
    nav: { cases: 'Cases', blog: 'Articles', home: 'Home', back: 'Back', more: 'Next' },
  },
}

/* Case study cards: the temporary works from jacobschneider.design */
export const works = [
  { slug: 'museum-villa', label: 'Museum Villa', video: '/ref/assets/video/museum-villa.mp4', poster: '/ref/assets/img/poster-museum-villa.png', vx: 48, vy: 48, vw: 466, vh: 264, mar: '1920/1080' },
  { slug: 'mollie-hive', label: 'Mollie X Hive', video: '/ref/assets/video/mollie-hive.mp4', poster: '/ref/assets/img/poster-mollie-hive.png', vx: 50, vy: 48, vw: 463, vh: 290, mar: '1724/1080' },
  { slug: 'ai-at-mollie', label: 'AI at Mollie', video: '/ref/assets/video/ai-at-mollie.mp4', poster: '', vx: 48, vy: 42, vw: 466, vh: 316, mar: '302/211' },
  { slug: 'letters', label: 'Letters', video: '/ref/assets/video/letters.mp4', poster: '/ref/assets/img/poster-letters.png', vx: 48, vy: 48, vw: 466, vh: 288, mar: '1748/1080' },
  { slug: 'elvex', label: 'Elvex', video: '/ref/assets/video/elvex.mp4', poster: '', vx: 48, vy: 38, vw: 466, vh: 325, mar: '1548/1080' },
  { slug: 'itgwo', label: 'ITGWO', video: '/ref/assets/video/itgwo.mp4', poster: '', vx: 48, vy: 48, vw: 466, vh: 303, mar: '1660/1080' },
  { slug: 'agency-template', label: 'Agency Template', video: '/ref/assets/video/agency-template.mp4', poster: '', vx: 48, vy: 48, vw: 466, vh: 266, mar: '1320/754' },
  { slug: 'moda', label: 'MODA', video: '/ref/assets/video/moda.mp4', poster: '', vx: 48, vy: 48, vw: 466, vh: 265, mar: '1896/1080' },
]

/* Empty article placeholders — fill in later */
export interface Article { slug: string; title: string; category: string; date: string; excerpt: string }
export const articles: Record<Lang, Article[]> = {
  ru: [
    { slug: 'article-one', title: 'Статья 1', category: 'Product Design', date: '2026', excerpt: 'Заглушка статьи — текст будет добавлен позже.' },
    { slug: 'article-two', title: 'Статья 2', category: 'UX / UI', date: '2026', excerpt: 'Заглушка статьи — текст будет добавлен позже.' },
    { slug: 'article-three', title: 'Статья 3', category: 'Design Systems', date: '2026', excerpt: 'Заглушка статьи — текст появится позже.' },
  ],
  en: [
    { slug: 'article-one', title: 'Article 1', category: 'Product Design', date: '2026', excerpt: 'Placeholder article — content to be added later.' },
    { slug: 'article-two', title: 'Article 2', category: 'UX / UI', date: '2026', excerpt: 'Placeholder article — content to be added later.' },
    { slug: 'article-three', title: 'Article 3', category: 'Design Systems', date: '2026', excerpt: 'Placeholder article — content to be added later.' },
  ],
}

/* Resolve lang from route */
export function langFromPath(pathname: string): Lang {
  return pathname.startsWith('/en') ? 'en' : 'ru'
}
