import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { Plus } from "lucide-react"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { faq } from "@/data/content"
import { DURATION, EASE } from "@/lib/motion"

/**
 * Бытовые вопросы, которые задаёт любой нормальный человек перед процедурой
 * и на которые типовой сайт ниши не отвечает.
 *
 * Разметка — <button aria-expanded> + панель: работает с клавиатуры и
 * читается диктором. Layout-анимация раскрытия — единственная анимация здесь.
 */
export function Faq() {
  const [open, setOpen] = useState(0)
  const shouldReduce = useReducedMotion()

  return (
    <Section id="faq">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-24">
            <h2 className="text-headline">Частые вопросы</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Если вашего вопроса здесь нет — напишите в чат. Отвечаем текстом и до
              записи, а не «приходите, на месте всё расскажем».
            </p>
          </div>
        </Reveal>

        <ul className="divide-y divide-border border-y border-border">
          {faq.map((item, i) => {
            const isOpen = open === i
            return (
              <li key={item.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold">{item.q}</span>
                    <motion.span
                      animate={shouldReduce ? undefined : { rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: DURATION.fast, ease: EASE.out }}
                      className="mt-1 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    >
                      <Plus className="size-5" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${i}`}
                      key="panel"
                      initial={shouldReduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: DURATION.base, ease: EASE.out }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
