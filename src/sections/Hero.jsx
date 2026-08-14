import { motion } from "motion/react"
import { ArrowRight, MessageCircle } from "lucide-react"
import { Section } from "@/components/layout/Section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { TextReveal } from "@/components/motion/TextReveal"
import { Magnetic } from "@/components/motion/Magnetic"
import { Parallax } from "@/components/motion/Parallax"
import { Unmask } from "@/components/motion/Unmask"
import { Disclaimer } from "@/components/ui/Disclaimer"
import { asset, hero, salon } from "@/data"
import { hoverLift, useInteraction } from "@/lib/motion"

/**
 * Первый экран. Ключевая анимация страницы — сборка заголовка по словам,
 * больше TextReveal нигде не повторяется.
 *
 * Фото помещения справа стоит вместо стоковой модели с идеальной кожей:
 * человек хочет увидеть, куда придёт, а не чужое лицо.
 */
export function Hero() {
  const lift = useInteraction(hoverLift)

  return (
    <Section size="hero" id="top" className="overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {hero.eyebrow}
            </p>
          </Reveal>

          {/* 16ch, а не 13: на 13 русский заголовок ломался на четыре строки
              и первый экран становился лестницей из обрубков. */}
          <TextReveal
            as="h1"
            text={hero.title}
            className="mt-5 max-w-[16ch] text-display font-display"
          />

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {hero.lead}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button asChild size="lg" variant="accent">
                  {/* Мессенджер может быть не заведён у конкретного салона —
                      тогда ведём на телефон, а не на wa.me/undefined. */}
                  <a
                    href={salon.whatsapp ?? salon.phoneHref}
                    target={salon.whatsapp ? "_blank" : undefined}
                    rel={salon.whatsapp ? "noreferrer noopener" : undefined}
                  >
                    <MessageCircle aria-hidden="true" />
                    {hero.primaryCta.label}
                  </a>
                </Button>
              </Magnetic>
              <Button asChild size="lg" variant="outline">
                <a href={hero.secondaryCta.href}>
                  {hero.secondaryCta.label}
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-4 text-sm text-muted-foreground">
              Или просто позвоните:{" "}
              <a
                href={salon.phoneHref}
                className="inline-flex min-h-6 items-center py-0.5 font-medium text-foreground underline underline-offset-4"
              >
                {salon.phone}
              </a>
              . {salon.hours}
            </p>
          </Reveal>
        </div>

        <Parallax speed={0.08} className="relative">
          {/* Свечение живёт под кадром и уходит за его край — оно должно
              читаться как свет в комнате, а не как рамка вокруг картинки. */}
          <div
            aria-hidden="true"
            className="glow-warm pointer-events-none absolute -inset-x-16 -inset-y-20 -z-10 blur-2xl"
          />
          <Unmask from="bottom">
            <img
              src={asset("hero.webp")}
              alt=""
              // Единственная картинка выше сгиба: грузим сразу и в первую
              // очередь, это и есть LCP страницы.
              fetchPriority="high"
              decoding="async"
              width="1024"
              height="1536"
              // Кадр вертикальный 2:3 и без ограничения оказывается на две
              // головы выше текстовой колонки. Сетка выравнивает по центру,
              // и весь текст съезжал вниз от разницы высот.
              // object-position к низу: в кадре пустота сверху и шёлк снизу,
              // а обрезка по центру оставляла бы именно середину — самое
              // невыразительное место снимка.
              className="max-h-[34rem] w-full rounded-card object-cover object-[center_72%]"
            />
          </Unmask>
        </Parallax>
      </div>

      <Stagger className="mt-14 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-3">
        {hero.facts.map((fact) => (
          <StaggerItem key={fact.value}>
            <motion.div {...lift} className="h-full bg-card p-6">
              <p className="font-display text-xl font-semibold">{fact.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{fact.label}</p>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>

      <Disclaimer className="mt-5" />
    </Section>
  )
}
