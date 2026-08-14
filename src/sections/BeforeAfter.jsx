import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { CompareSlider } from "@/components/ui/CompareSlider"
import { Disclaimer } from "@/components/ui/Disclaimer"
import { beforeAfter } from "@/data"

/**
 * Фото «до/после» — самый частый способ обмануть в этой нише и потому самый
 * подозрительный блок для клиента. Поэтому у каждой пары подписано, сколько
 * было процедур, с каким интервалом и сколько прошло времени.
 *
 * Публикация узнаваемого изображения человека требует письменного согласия
 * (ст. 152.1 ГК РФ) — переписки в мессенджере недостаточно.
 */
/**
 * Пока настоящих пар нет, слайдер всё равно показываем: это ключевая
 * интеракция секции, и заказчику надо увидеть, как она работает. Но подписи
 * честные — «место под пару фото», а не выдуманные «6 процедур».
 */
const EMPTY_CASES = [
  { id: "slot-1", label: "Место под пару фото", meta: null },
  { id: "slot-2", label: "Место под пару фото", meta: null },
]

export function BeforeAfter() {
  const cases = beforeAfter.cases?.length ? beforeAfter.cases : EMPTY_CASES

  return (
    <Section id="results">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-headline">{beforeAfter.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{beforeAfter.lead}</p>
        </div>
      </Reveal>

      <Stagger className="mt-12 grid gap-8 md:grid-cols-2">
        {cases.map((item) => (
          <StaggerItem key={item.id}>
            <CompareSlider
              caption={item.label}
              meta={
                item.meta === null
                  ? beforeAfter.emptyNote
                  : [item.procedures, item.interval, item.span].filter(Boolean).join(" · ")
              }
              before={item.before}
              after={item.after}
            />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={0.05}>
        <div className="mt-8 rounded-card border border-border bg-card p-5">
          <p className="text-sm leading-relaxed">{beforeAfter.note}</p>
          <Disclaimer className="mt-2" />
        </div>
      </Reveal>
    </Section>
  )
}
