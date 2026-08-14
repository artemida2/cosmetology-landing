import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { safety, salon } from "@/data"

/**
 * Единственная инвертированная секция на странице. Тёмная плашка здесь
 * работает как смысловая пауза перед FAQ, а не как «дизайнерский приём»,
 * поэтому больше нигде не повторяется.
 */
export function Safety() {
  return (
    <Section id="safety" className="bg-ink text-ink-foreground">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-headline">{safety.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{safety.lead}</p>
        </div>
      </Reveal>

      <Stagger className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {safety.items.map((item, i) => (
          <StaggerItem key={item.title}>
            <div className="border-t border-ink-foreground/15 pt-5">
              <p className="font-display text-sm tabular-nums text-ink-muted">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Лицензии может не быть в данных — тогда строки просто нет.
          Заглушка «лицензия № —» читается как сломанная подстановка. */}
      {salon.license ? (
        <Reveal delay={0.08}>
          <p className="mt-12 text-sm text-ink-muted">
            Медицинская лицензия № {salon.license.number}
            {salon.license.date ? ` от ${salon.license.date}` : null}
            {salon.license.issuedBy ? `, ${salon.license.issuedBy}` : null}.{" "}
            {salon.license.link ? (
              /* inline-block с min-h-6: строчная ссылка внутри абзаца имела
                 высоту 17px, а WCAG 2.5.8 (AA) требует минимум 24px по цели. */
              <a
                href={salon.license.link}
                className="inline-block min-h-6 font-medium text-ink-foreground underline underline-offset-4"
              >
                Посмотреть документ
              </a>
            ) : null}
          </p>
        </Reveal>
      ) : null}
    </Section>
  )
}
