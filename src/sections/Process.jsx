import { useRef } from "react"
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react"
import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { Disclaimer } from "@/components/ui/Disclaimer"
import { process } from "@/data/content"

/**
 * Пошаговое описание процедуры, включая неприятные места.
 *
 * Ключевая анимация экрана — линия слева, которая заполняется по мере
 * прокрутки списка. Ровно один scroll-linked эффект на страницу.
 */
export function Process() {
  const shouldReduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 65%"],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 })

  return (
    <Section id="process" className="bg-secondary/50">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-headline">{process.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{process.lead}</p>
        </div>
      </Reveal>

      <div ref={ref} className="relative mt-12 pl-8 sm:pl-12">
        {/* Направляющая линия */}
        <div className="absolute left-2.5 top-2 bottom-2 w-px bg-border sm:left-4" aria-hidden="true">
          {shouldReduce ? (
            <div className="h-full w-px bg-primary/60" />
          ) : (
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="h-full w-px bg-primary"
            />
          )}
        </div>

        <Stagger className="grid gap-8 sm:gap-10" step={0.06}>
          {process.steps.map((step) => (
            <StaggerItem key={step.n}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-1 flex size-5 items-center justify-center rounded-full border border-border bg-background sm:-left-12"
                >
                  <span className="size-1.5 rounded-full bg-primary" />
                </span>

                <p className="font-display text-sm font-semibold tabular-nums text-primary">
                  {step.n}
                </p>
                <h3 className="mt-1 text-xl">{step.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed">
                  <span className="font-medium">Что вы почувствуете: </span>
                  <span className="text-muted-foreground">{step.feel}</span>
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Disclaimer className="mt-10" />
    </Section>
  )
}
