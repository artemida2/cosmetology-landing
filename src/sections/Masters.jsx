import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { PhotoSlot } from "@/components/ui/PhotoSlot"
import { masters } from "@/data/content"

/**
 * «Кто именно будет работать». За инъекциями человек идёт к врачу, а не
 * к бренду салона — поэтому здесь фамилия, образование с годом и стаж,
 * а не обезличенное «наши специалисты».
 */
export function Masters() {
  return (
    <Section id="masters">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-headline">Кто будет работать</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Записываетесь к конкретному человеку. Если мастер заболел или уволился —
            предупредим заранее и предложим перенести, а не подменим в день визита.
          </p>
        </div>
      </Reveal>

      <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {masters.map((master) => (
          <StaggerItem key={master.id}>
            <article className="flex h-full flex-col">
              <PhotoSlot
                tint={master.tint}
                ratio="1 / 1"
                label="Портрет мастера"
                hint="Свой снимок, а не сток"
              />
              <div className="mt-5">
                <h3 className="text-xl">{master.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{master.role}</p>
                <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <div>
                    <dt className="sr-only">Образование</dt>
                    <dd>{master.education}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Дополнительно</dt>
                    <dd>{master.extra}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Стаж</dt>
                    <dd className="font-medium text-foreground">{master.experience}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
