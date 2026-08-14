/**
 * ============================================================================
 * СБОРКА ДАННЫХ: ниша «салон красоты» + конкретный салон
 * ============================================================================
 *
 * Секции импортируют только отсюда. Прямые импорты niche.js или business.json
 * из компонентов запрещены — иначе слои перемешаются и клон перестанет
 * собираться подстановкой.
 *
 *   niche.js       — одинаково у всех салонов ниши. Правится один раз.
 *   business.json  — конкретный салон. Правится клон-скриптом.
 *   этот файл      — склеивает одно с другим.
 *
 * Мастера, отзывы и пары «до/после» приходят из business.json и у нишевого
 * шаблона пустые: выдумывать людей и результаты нельзя. Пустой массив —
 * это не поломка, а штатное состояние: секция рисует оформленный слот
 * с объяснением, что сюда встанет.
 */

import business from "./business.json"
import seoTemplates from "./seo.json"
import * as niche from "./niche"

/* ----------------------------------------------------------- подстановки */

const TOKENS = {
  name: business.name,
  city: business.city,
  cityIn: business.cityIn,
  phone: business.phone,
  address: business.address,
  tagline: business.tagline,
}

export function fill(value) {
  if (typeof value !== "string") return value
  return value.replace(/\{(\w+)\}/g, (whole, key) => TOKENS[key] ?? whole)
}

/**
 * Путь к файлу из public/ с учётом базового пути сборки.
 *
 * На GitHub Pages сайт лежит не в корне домена, а в /<репозиторий>/, поэтому
 * «/img/hero.webp» там ведёт в никуда. BASE_URL Vite подставляет сам —
 * и локально, и в CI.
 *
 * Ветка с __INLINE_ASSETS__ нужна одностраничному превью: там весь сайт
 * лежит одним файлом, внешние запросы запрещены, и scripts/preview.mjs
 * подкладывает сюда карту «имя файла -> data-URI». В обычной сборке этой
 * переменной нет, и путь считается как обычно.
 */
export const asset = (file) =>
  globalThis.__INLINE_ASSETS__?.[file] ?? `${import.meta.env.BASE_URL}img/${file}`

function fillDeep(value) {
  if (typeof value === "string") return fill(value)
  if (Array.isArray(value)) return value.map(fillDeep)
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillDeep(v)]))
  }
  return value
}

/* -------------------------------------------------------------- контакты */

const digits = (s) => String(s ?? "").replace(/\D/g, "")

/**
 * Ссылки собираются из телефона и юзернеймов, а не хранятся отдельно: иначе
 * при смене номера в подвале остаётся старый tel:. Пустое поле означает
 * «канала нет» — секция сама решит не рисовать кнопку, а не выведет wa.me/.
 */
export const contacts = {
  phone: business.phone,
  phoneHref: `tel:+${digits(business.phone)}`,
  whatsapp: business.whatsapp ? `https://wa.me/${digits(business.whatsapp)}` : null,
  telegram: business.telegram ? `https://t.me/${business.telegram.replace(/^@/, "")}` : null,
  // У части точек в регионах ВКонтакте — единственный канал кроме телефона.
  vk: business.vk || null,
  email: business.email || null,
  emailHref: business.email ? `mailto:${business.email}` : null,
  mapLink: business.mapLink || null,
  address: business.address,
  addressFull: [business.city, business.address].filter(Boolean).join(", "),
  addressNote: business.addressNote || null,
  // Пусто — часов у нас нет. Выдуманный график хуже отсутствующего:
  // по нему приезжают к закрытой двери.
  hours: business.hours || null,
}

/**
 * Куда ведёт главная кнопка «написать». Первый заведённый канал по порядку
 * предпочтения, иначе телефон.
 *
 * Нужно потому, что каналы у точек разные: где-то только WhatsApp, где-то
 * только ВКонтакте. Раньше кнопка знала лишь про WhatsApp, и у точки без
 * него подпись «Написать ВКонтакте» вела на tel: — подпись обещала одно,
 * ссылка делала другое.
 */
contacts.messenger = contacts.whatsapp ?? contacts.telegram ?? contacts.vk ?? null
contacts.primaryHref = contacts.messenger ?? contacts.phoneHref

/* ------------------------------------------------- переопределения ниши */

/**
 * Ниша задаёт рамку, но точки внутри одной ниши различаются сильнее, чем
 * названием и телефоном: у одной инъекции и чистки, у другой только
 * коррекция фигуры, у третьей одна эпиляция. Поэтому клиент может не только
 * дописать своё, но и переписать любой нишевый блок.
 *
 * Слияние глубокое, но массивы заменяются целиком: наполовину переписанный
 * список шагов процедуры — это почти всегда ошибка, а не намерение.
 */
function deepMerge(base, patch) {
  if (patch === undefined) return base
  if (patch === null || Array.isArray(patch) || typeof patch !== "object") return patch
  if (base === null || typeof base !== "object" || Array.isArray(base)) return patch
  const out = { ...base }
  for (const [k, v] of Object.entries(patch)) out[k] = deepMerge(base[k], v)
  return out
}

const overrides = business.nicheOverrides ?? {}
const from = (key) => fillDeep(deepMerge(niche[key], overrides[key]))

/** Секции, которые этой точке не подходят. Читается в App.jsx. */
export const hiddenSections = new Set(business.hideSections ?? [])

/* --------------------------------------------------------------- услуги */

/**
 * Порядок сборки прайса:
 *   1. берём нишевые группы, выбрасываем ненужные точке (hideServices);
 *   2. в оставшихся заменяем позиции, если у точки свои цены
 *      (serviceOverrides по id группы — тексты группы при этом сохраняются);
 *   3. дописываем extraServices: с полем group — в конец своей группы,
 *      без него — в отдельную.
 *
 * Типовое идёт первым, потому что за ним и приходят, а специфика точки —
 * уточнение.
 */
function mergeServices() {
  const hidden = new Set(business.hideServices ?? [])
  const patches = business.serviceOverrides ?? {}

  const groups = from("services")
    .filter((g) => !hidden.has(g.id))
    .map((g) => {
      const patch = patches[g.id]
      return { ...g, ...(patch ?? {}), items: [...(patch?.items ?? g.items)] }
    })

  const own = []
  for (const extra of business.extraServices ?? []) {
    const target = extra.group && groups.find((g) => g.id === extra.group || g.name === extra.group)
    const item = { name: extra.name, price: extra.price, note: extra.note }
    if (target) target.items.push(item)
    else own.push({ ...item, group: extra.groupName })
  }

  if (own.length) {
    // Название отдельной группы можно задать через extraGroupName, иначе
    // нейтральное: «Ещё у нас есть» уместно не всякой точке.
    groups.push({
      id: "extra",
      name: business.extraGroupName ?? "Ещё у нас есть",
      items: own.map(({ group, ...rest }) => rest),
    })
  }
  return groups
}

/* ------------------------------------------------------------- экспорты */

export { business }

export const hero = from("hero")
export const urgent = from("urgent")
export const services = mergeServices()
export const process = from("process")
export const safety = from("safety")
export const seo = fillDeep(deepMerge(seoTemplates, overrides.seo))

/** Пункты меню, ведущие в скрытые секции, из навигации убираются. */
export const nav = from("nav").filter((item) => !hiddenSections.has(item.href.replace("#", "")))

export const faq = [...from("faq"), ...(business.extraFaq ?? [])]

/**
 * Рамка секции — из ниши, содержимое — из салона.
 *
 * В business.json лежат только имена файлов: путь зависит от того, куда
 * задеплоен сайт, и собирается через asset() здесь, а не хранится в данных.
 */
export const masters = {
  ...from("masters"),
  items: (business.masters ?? []).map((m) => ({
    ...m,
    photo: m.photo ? asset(m.photo) : null,
  })),
}

export const reviews = { ...from("reviews"), items: business.reviews ?? [] }

export const beforeAfter = {
  ...from("beforeAfter"),
  cases: (business.beforeAfter ?? []).map((c) => ({
    ...c,
    before: c.before ? asset(c.before) : null,
    after: c.after ? asset(c.after) : null,
  })),
}

export const DISCLAIMER = overrides.disclaimer ?? niche.disclaimer

/**
 * Реквизиты. Пустые поля означают «данных пока нет» — секции об этом знают
 * и просто не выводят строку. Показывать «ОГРН —» хуже, чем не показывать
 * ничего: это выглядит как сломанная подстановка.
 */
const rawLegal = business.legal ?? {}
export const legal = {
  ogrn: rawLegal.ogrn || null,
  inn: rawLegal.inn || null,
  license: rawLegal.license?.number ? rawLegal.license : null,
  legalName: business.legalName || null,
  disclaimer: DISCLAIMER,
}

/**
 * Плоское представление салона для секций: название, контакты и реквизиты
 * в одном объекте. Секции не должны знать, что часть полей лежит в
 * business.json, а часть собрана здесь, — им нужен адрес и телефон.
 * Слои от этого не размываются: писать сюда по-прежнему неоткуда, кроме
 * business.json.
 */
export const salon = { ...business, ...contacts, ...legal }
