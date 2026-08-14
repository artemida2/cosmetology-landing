#!/usr/bin/env node
/**
 * Проверка, что демо-заглушки не уехали в прод.
 *
 *   npm run check:legal            предупреждает, код возврата 0
 *   npm run check:legal -- --strict падает, если что-то осталось
 *
 * Смысл простой: шаблон с правдоподобно выглядящим, но выдуманным номером
 * лицензии однажды опубликуют как есть. Пусть лучше об этом скажет сборка.
 */

import { readFileSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const STRICT = process.argv.includes("--strict")

const SCAN_DIRS = ["src", "."]
const SKIP = new Set(["node_modules", "dist", ".git", "scripts", "public"])
const EXT = new Set([".js", ".jsx", ".html", ".md"])

const RULES = [
  { re: /__[A-Z_]+__/g, what: "незаполненный плейсхолдер шаблона" },
  { re: /\b0000000000000\b/g, what: "нулевой ОГРН" },
  { re: /ЛО-00-01-000000/g, what: "нулевой номер лицензии" },
  { re: /\+7 \(000\) 000-00-00|\+70000000000/g, what: "нулевой телефон" },
  { re: /REPLACE/g, what: "метка REPLACE" },
  { re: /Демо-отзыв/g, what: "демо-отзыв без источника" },
  { re: /ООО «Название»/g, what: "заглушка юрлица" },
  { re: /noindex/g, what: "noindex — страница закрыта от поиска" },
]

/** Требования, которые должны ПРИСУТСТВОВАТЬ. Их отсутствие — тоже ошибка. */
const REQUIRED = [
  {
    file: "src/data/content.js",
    re: /Имеются противопоказания\. Необходимо получить консультацию специалиста\./,
    what: "оговорка по ст. 24 ФЗ «О рекламе»",
  },
  {
    file: "src/App.jsx",
    re: /PrivacyDialog/,
    what: "политика обработки персональных данных",
  },
]

const files = []
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) continue
    const full = path.join(dir, entry)
    if (statSync(full).isDirectory()) walk(full)
    else if (EXT.has(path.extname(entry))) files.push(full)
  }
}
for (const dir of SCAN_DIRS) {
  const full = path.join(ROOT, dir)
  try {
    if (statSync(full).isDirectory()) walk(full)
  } catch {
    /* нет такой папки — пропускаем */
  }
}

const found = []
for (const file of [...new Set(files)]) {
  const text = readFileSync(file, "utf8")
  for (const rule of RULES) {
    const hits = text.match(rule.re)
    if (hits) found.push({ file: path.relative(ROOT, file), what: rule.what, count: hits.length })
  }
}

const missing = []
for (const req of REQUIRED) {
  try {
    if (!req.re.test(readFileSync(path.join(ROOT, req.file), "utf8"))) {
      missing.push(req)
    }
  } catch {
    missing.push(req)
  }
}

console.log("\n  Проверка юридического слоя и заглушек\n")

if (missing.length) {
  for (const m of missing) {
    console.log(`  ✗ отсутствует: ${m.what} (${m.file})`)
  }
  console.log()
}

if (found.length) {
  const byWhat = new Map()
  for (const f of found) {
    const key = f.what
    byWhat.set(key, (byWhat.get(key) ?? 0) + f.count)
  }
  for (const [what, count] of byWhat) {
    console.log(`  ! ${what} — ${count} шт.`)
  }
  const uniqueFiles = [...new Set(found.map((f) => f.file))]
  console.log(`\n  Файлы: ${uniqueFiles.join(", ")}`)
} else {
  console.log("  ✓ заглушек не осталось")
}

const problems = found.length + missing.length

if (!problems) {
  console.log("\n  Всё чисто.\n")
  process.exit(0)
}

if (STRICT) {
  console.log("\n  Режим --strict: сборка остановлена. Замените данные и повторите.\n")
  process.exit(1)
}

console.log(
  "\n  Это демо-сборка, поэтому предупреждение, а не ошибка.\n" +
    "  Перед публикацией реального сайта: npm run check:legal -- --strict\n",
)
