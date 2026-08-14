import { ShieldCheck } from "lucide-react"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { Disclaimer } from "@/components/ui/Disclaimer"
import { asset, services } from "@/data"
import { cn } from "@/lib/utils"

/**
 * Услуги с полной ценой. Ключевое отличие от типового сайта ниши:
 *  • названа марка аппарата, а не «инновационное оборудование»;
 *  • цена за конкретную зону, а не «от 500 ₽ за первую»;
 *  • в каждой группе есть строка «что честно» — то, что обычно умалчивают.
 *
 * Раскладка: развороты во всю ширину, кадр прилипает и стоит, пока мимо
 * проезжает прайс. Стороны чередуются, чтобы четыре полосы подряд не
 * читались как одна длинная таблица.
 *
 * Почему не сетка карточек, как было раньше: у каждой группы свой кадр,
 * а карточка 2×2 сжимает вертикальный кадр до марки. И почему не полноэкранные
 * панели со стопкой — прайс из четырёх строк с примечаниями в экран не влезает
 * на телефоне, а резать цены ради эффекта нельзя: за ними и приходят.
 */
export function Services() {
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

      <div className="mt-16 space-y-24 lg:space-y-32">
        {services.map((service, i) => {
          const mirrored = i % 2 === 1

          return (
            <article
              key={service.id}
              className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
            >
              {service.image ? (
                <Reveal
                  className={cn(
                    // Прилипает только на широком экране: на телефоне колонки
                    // становятся одна под другой, и липкий кадр просто закрыл бы прайс.
                    "lg:sticky lg:top-28",
                    mirrored && "lg:order-2",
                  )}
                >
                  <img
                    src={asset(service.image)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="900"
                    height="1350"
                    className="max-h-[68vh] w-full rounded-card object-cover"
                  />
                </Reveal>
              ) : null}

              <div className={cn("min-w-0", mirrored && "lg:order-1")}>
                <Reveal>
                  {/* flex-wrap обязателен: на 375px «Инъекционная косметология»
                      плюс неусыхаемая плашка «По лицензии» иначе распирают
                      колонку и дают горизонтальный скролл всей странице. */}
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <h3 className="min-w-0 text-headline">{service.name}</h3>
                    {service.licensed ? (
                      <span className="mt-2 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-2xs font-medium uppercase tracking-wider text-secondary-foreground">
                        <ShieldCheck className="size-3.5" aria-hidden="true" />
                        По лицензии
                      </span>
                    ) : null}
                  </div>

                  {service.device ? (
                    <p className="mt-3 text-sm font-medium text-primary">{service.device}</p>
                  ) : null}
                  {service.summary ? (
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>
                  ) : null}
                </Reveal>

                <Stagger className="mt-9 border-t border-border" step={0.05}>
                  {service.items.map((item) => (
                    <StaggerItem key={item.name} className="border-b border-border">
                      <div className="flex items-baseline justify-between gap-6 py-4">
                        <span className="min-w-0 text-lg">{item.name}</span>
                        {item.price ? (
                          <span className="shrink-0 text-right text-lg font-semibold tabular-nums">
                            {item.price}
                          </span>
                        ) : null}
                      </div>
                      {item.note ? (
                        <p className="-mt-2 max-w-[85%] pb-4 text-xs text-muted-foreground">
                          {item.note}
                        </p>
                      ) : null}
                    </StaggerItem>
                  ))}
                </Stagger>

                {service.priceNote ? (
                  <p className="mt-4 text-xs text-muted-foreground">{service.priceNote}</p>
                ) : null}

                {service.honest ? (
                  <Reveal>
                    <p className="mt-8 border-l-2 border-accent pl-5 text-base leading-relaxed">
                      <span className="font-medium">Честно: </span>
                      <span className="text-muted-foreground">{service.honest}</span>
                    </p>
                  </Reveal>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>

      <Disclaimer className="mt-16" />
    </Section>
  )
}
