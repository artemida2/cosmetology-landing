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
  email: business.email || null,
  emailHref: business.email ? `mailto:${business.email}` : null,
  mapLink: business.mapLink || null,
  address: business.address,
  addressFull: [business.city, business.address].filter(Boolean).join(", "),
  addressNote: business.addressNote || null,
  hours: business.hours,
}

/* --------------------------------------------------------------- услуги */

/**
 * Услуги салона дописываются в конец своей нишевой группы, а если такой
 * группы нет — собираются в отдельную. Порядок важен: типовое идёт первым,
 * потому что за ним и приходят, а специфика салона — уточнение.
 */
function mergeServices() {
  const groups = fillDeep(niche.services).map((g) => ({ ...g, items: [...g.items] }))
  const own = []

  for (const extra of business.extraServices ?? []) {
    const target = extra.group && groups.find((g) => g.id === extra.group || g.name === extra.group)
    const item = { name: extra.name, price: extra.price, note: extra.note }
    if (target) target.items.push(item)
    else own.push(item)
  }

  if (own.length) {
    groups.push({
      id: "extra",
      name: "Ещё у нас есть",
      summary: "Услуги этого салона сверх типового набора.",
      items: own,
    })
  }
  return groups
}

/* ------------------------------------------------------------- экспорты */

export { business }

export const hero = fillDeep(niche.hero)
export const urgent = fillDeep(niche.urgent)
export const services = mergeServices()
export const process = fillDeep(niche.process)
export const safety = fillDeep(niche.safety)
export const nav = fillDeep(niche.nav)
export const seo = fillDeep(seoTemplates)
export const faq = [...fillDeep(niche.faq), ...(business.extraFaq ?? [])]

/**
 * Рамка секции — из ниши, содержимое — из салона.
 *
 * В business.json лежат только имена файлов: путь зависит от того, куда
 * задеплоен сайт, и собирается через asset() здесь, а не хранится в данных.
 */
export const masters = {
  ...fillDeep(niche.masters),
  items: (business.masters ?? []).map((m) => ({
    ...m,
    photo: m.photo ? asset(m.photo) : null,
  })),
}

export const reviews = { ...fillDeep(niche.reviews), items: business.reviews ?? [] }

export const beforeAfter = {
  ...fillDeep(niche.beforeAfter),
  cases: (business.beforeAfter ?? []).map((c) => ({
    ...c,
    before: c.before ? asset(c.before) : null,
    after: c.after ? asset(c.after) : null,
  })),
}

export const DISCLAIMER = niche.disclaimer

export const legal = {
  ...business.legal,
  legalName: business.legalName,
  disclaimer: niche.disclaimer,
}

/**
 * Плоское представление салона для секций: название, контакты и реквизиты
 * в одном объекте. Секции не должны знать, что часть полей лежит в
 * business.json, а часть собрана здесь, — им нужен адрес и телефон.
 * Слои от этого не размываются: писать сюда по-прежнему неоткуда, кроме
 * business.json.
 */
export const salon = { ...business, ...contacts, ...legal }
