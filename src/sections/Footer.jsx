import { Disclaimer } from "@/components/ui/Disclaimer"
import { nav, salon } from "@/data"

/**
 * Подвал с реквизитами. Для лицензируемых процедур обязательны данные
 * исполнителя и отдельно — номер, дата и орган, выдавший лицензию.
 */
export function Footer({ onOpenPolicy }) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl font-semibold">{salon.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{salon.tagline}</p>
            <p className="mt-5 text-sm text-muted-foreground">
              {salon.city}, {salon.address}
              {salon.hours ? (
                <>
                  <br />
                  {salon.hours}
                </>
              ) : null}
            </p>
            <a
              href={salon.phoneHref}
              className="mt-3 inline-flex min-h-6 items-center py-1 text-sm font-medium underline underline-offset-4"
            >
              {salon.phone}
            </a>
          </div>

          <nav aria-label="Разделы сайта">
            <p className="text-sm font-medium">Разделы</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-6 items-center py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-medium">Документы</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={onOpenPolicy}
                  className="inline-flex min-h-6 items-center py-1 text-left text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  Политика обработки персональных данных
                </button>
              </li>
              {salon.license?.link ? (
                <li>
                  <a
                    href={salon.license.link}
                    className="inline-flex min-h-6 items-center py-1 text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Медицинская лицензия
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 space-y-2 border-t border-border pt-8 text-xs leading-relaxed text-muted-foreground">
          {/* Строка реквизитов собирается из того, что есть. Нет ничего —
              строки нет: «ОГРН —» выглядит как сломанная подстановка. */}
          {(() => {
            const parts = [
              salon.legalName,
              salon.ogrn && `ОГРН ${salon.ogrn}`,
              salon.inn && `ИНН ${salon.inn}`,
              salon.license &&
                `Медицинская лицензия № ${salon.license.number}` +
                  (salon.license.date ? ` от ${salon.license.date}` : "") +
                  (salon.license.issuedBy ? `, выдана: ${salon.license.issuedBy}` : ""),
            ].filter(Boolean)
            return parts.length ? <p>{parts.join(". ")}.</p> : null
          })()}
          <Disclaimer />
          <p>
            Информация на сайте не является публичной офертой. Результат процедур
            индивидуален. © {year} {salon.name}.
          </p>
        </div>
      </div>
    </footer>
  )
}
