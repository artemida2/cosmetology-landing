import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { PhotoSlot } from "@/components/ui/PhotoSlot"
import { masters } from "@/data"

/**
 * «Кто именно будет работать». За инъекциями человек идёт к врачу, а не
 * к бренду салона — поэтому здесь фамилия, образование с годом и стаж,
 * а не обезличенное «наши специалисты».
 *
 * Пустой список — штатное состояние нишевого шаблона и нового клона:
 * выдумывать людей нельзя, поэтому рисуем оформленные слоты и прямо пишем,
 * что сюда встанет. Заполняется через masters в business.json.
 */

/** Оттенки слотов чередуются, чтобы пустая секция не выглядела как сбой загрузки. */
const SLOT_TINTS = ["primary", "accent", "ink"]

function EmptySlots({ note }) {
  return (
    <>
      <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SLOT_TINTS.map((tint) => (
          <StaggerItem key={tint}>
            <PhotoSlot
              tint={tint}
              ratio="1 / 1"
              label="Портрет мастера"
              hint="Свой снимок, а не сток"
            />
          </StaggerItem>
        ))}
      </Stagger>
      <p className="mt-6 text-sm text-muted-foreground">{note}</p>
    </>
  )
}

export function Masters() {
  const items = masters.items ?? []

  return (
    <Section id="masters">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-headline">{masters.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{masters.lead}</p>
        </div>
      </Reveal>

      {items.length === 0 ? (
        <EmptySlots note={masters.emptyNote} />
      ) : (
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((master, i) => (
            <StaggerItem key={master.id ?? master.name}>
              <article className="flex h-full flex-col">
                <PhotoSlot
                  tint={master.tint ?? SLOT_TINTS[i % SLOT_TINTS.length]}
                  ratio="1 / 1"
                  label="Портрет мастера"
                  hint="Свой снимок, а не сток"
                  src={master.photo}
                />
                <div className="mt-5">
                  <h3 className="text-xl">{master.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{master.role}</p>
                  <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {master.education ? (
                      <div>
                        <dt className="sr-only">Образование</dt>
                        <dd>{master.education}</dd>
                      </div>
                    ) : null}
                    {master.extra ? (
                      <div>
                        <dt className="sr-only">Дополнительно</dt>
                        <dd>{master.extra}</dd>
                      </div>
                    ) : null}
                    {master.experience ? (
                      <div>
                        <dt className="sr-only">Стаж</dt>
                        <dd className="font-medium text-foreground">{master.experience}</dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </Section>
  )
}
