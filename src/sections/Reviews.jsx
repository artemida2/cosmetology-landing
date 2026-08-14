import { motion } from "motion/react"
import { ExternalLink } from "lucide-react"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { reviews } from "@/data"
import { hoverLift, useInteraction } from "@/lib/motion"

/**
 * Отзывы только со ссылкой на площадку. Карусель непроверяемых цитат —
 * ровно тот признак, по которому аудитория этой ниши распознаёт накрутку,
 * поэтому здесь обычный список и внешняя ссылка на каждый.
 */
export function Reviews() {
  const lift = useInteraction(hoverLift)
  const items = reviews.items ?? []

  /* Пустой список — штатное состояние нишевого шаблона и нового клона.
     Выдуманный отзыв хуже отсутствующего: он ровно то, что аудитория этой
     ниши распознаёт первым. Поэтому вместо карточек — честная строка. */
  if (items.length === 0) {
    return (
      <Section id="reviews" className="bg-secondary/50">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-headline">{reviews.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{reviews.lead}</p>
            <p className="mt-8 rounded-card border border-dashed border-border p-6 text-sm text-muted-foreground">
              {reviews.emptyNote}
            </p>
          </div>
        </Reveal>
      </Section>
    )
  }

  return (
    <Section id="reviews" className="bg-secondary/50">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-headline">{reviews.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{reviews.lead}</p>
        </div>
      </Reveal>

      <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((review) => (
          <StaggerItem key={review.id}>
            <motion.figure
              {...lift}
              className="flex h-full flex-col rounded-card border border-border bg-card p-6"
            >
              <blockquote className="text-sm leading-relaxed">{review.text}</blockquote>
              <figcaption className="mt-auto pt-5 text-xs text-muted-foreground">
                <span className="block font-medium text-foreground">{review.author}</span>
                <a
                  href={review.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1 inline-flex min-h-6 items-center gap-1 py-1 underline underline-offset-4"
                >
                  Источник: {review.source}
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </figcaption>
            </motion.figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
