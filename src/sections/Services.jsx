import { motion } from "motion/react"
import { ShieldCheck } from "lucide-react"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { Disclaimer } from "@/components/ui/Disclaimer"
import { services } from "@/data/content"
import { hoverLift, useInteraction } from "@/lib/motion"

/**
 * Услуги с полной ценой. Ключевое отличие от типового сайта ниши:
 *  • названа марка аппарата, а не «инновационное оборудование»;
 *  • цена за конкретную зону, а не «от 500 ₽ за первую»;
 *  • в каждой карточке есть строка «что честно» — то, что обычно умалчивают.
 *
 * Карточки не вложены друг в друга: цены внутри — это список, а не второй
 * уровень карточек с собственной рамкой.
 */
export function Services() {
  const lift = useInteraction(hoverLift)

  return (
    <Section id="services">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-headline">Услуги и цены</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Цены полные, за указанную зону или сеанс. Там, где стоит диапазон, рядом
            написано, от чего он зависит — доплаты «уже начали» не будет.
          </p>
        </div>
      </Reveal>

      <Stagger className="mt-12 grid gap-5 lg:grid-cols-2" step={0.08}>
        {services.map((service) => (
          <StaggerItem key={service.id} className="min-w-0">
            <motion.article
              {...lift}
              className="flex h-full flex-col rounded-card border border-border bg-card p-6 sm:p-8"
            >
              {/* flex-wrap обязателен: на 375px «Инъекционная косметология» плюс
                  неусыхаемая плашка «По лицензии» иначе распирают колонку сетки
                  и дают горизонтальный скролл всей странице. */}
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <h3 className="min-w-0 text-2xl">{service.name}</h3>
                {service.licensed ? (
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-2xs font-medium uppercase tracking-wider text-secondary-foreground">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    По лицензии
                  </span>
                ) : null}
              </div>

              <p className="mt-2 text-sm font-medium text-primary">{service.device}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>

              <ul className="mt-6 divide-y divide-border border-y border-border">
                {service.items.map((item) => (
                  <li key={item.name} className="py-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="min-w-0 text-sm">{item.name}</span>
                      <span className="shrink-0 text-right text-sm font-semibold tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    {item.note ? (
                      <p className="mt-1 max-w-[85%] text-xs text-muted-foreground">{item.note}</p>
                    ) : null}
                  </li>
                ))}
              </ul>

              <p className="mt-3 text-xs text-muted-foreground">{service.priceNote}</p>

              <p className="mt-auto pt-6 text-sm leading-relaxed">
                <span className="font-medium">Честно: </span>
                <span className="text-muted-foreground">{service.honest}</span>
              </p>
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>

      <Disclaimer className="mt-6" />
    </Section>
  )
}
