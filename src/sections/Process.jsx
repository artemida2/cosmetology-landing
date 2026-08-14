import { Section } from "@/components/layout/Section"
import { Reveal } from "@/components/motion/Reveal"
import { ScrollRail, RailCard } from "@/components/motion/ScrollRail"
import { Disclaimer } from "@/components/ui/Disclaimer"
import { process } from "@/data"

/**
 * Пошаговое описание процедуры, включая неприятные места.
 *
 * На широком экране шаги едут горизонтальным рельсом: секция прилипает,
 * карточки уезжают влево по мере прокрутки. Это единственный момент страницы,
 * где скролл перехватывается, и он выбран сюда осознанно — процедура и правда
 * последовательность, а горизонталь читается как «дальше, дальше, дальше».
 *
 * На узком экране и при prefers-reduced-motion — обычный вертикальный список:
 * там перехват скролла превращается из приёма в помеху.
 */
export function Process() {
  return (
    <Section id="process" className="bg-secondary/50">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-headline">{process.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{process.lead}</p>
        </div>
      </Reveal>

      <ScrollRail className="mt-12">
        {process.steps.map((step) => (
          <RailCard key={step.n}>
            <div className="flex items-baseline gap-4">
              {/* 35% давали контраст 1.85:1 при требуемых 3:1 для крупного
                  текста: номер шага несёт порядок, а не декорацию. */}
              <span className="font-display text-4xl font-semibold tabular-nums text-primary/60">
                {step.n}
              </span>
              <h3 className="text-2xl">{step.title}</h3>
            </div>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground">{step.text}</p>

            <p className="mt-auto pt-8 text-base leading-relaxed">
              <span className="font-medium">Что вы почувствуете: </span>
              <span className="text-muted-foreground">{step.feel}</span>
            </p>
          </RailCard>
        ))}
      </ScrollRail>

      <Disclaimer className="mt-10" />
    </Section>
  )
}
