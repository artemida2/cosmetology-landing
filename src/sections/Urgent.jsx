import { Check, MessageCircle, Phone, Send } from "lucide-react"
import { Section } from "@/components/layout/Section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion/Reveal"
import { Stagger, StaggerItem } from "@/components/motion/Stagger"
import { urgent, salon } from "@/data"

/**
 * Трек «горит». Стоит вторым экраном намеренно: человек в тревоге не листает
 * до контактов внизу, он уходит на следующий сайт из вкладки.
 *
 * Здесь нет формы «оставьте телефон — мы перезвоним»: этой персоне нужен
 * ответ сейчас, а не обещание перезвонить. Плюс форма затянула бы сбор
 * персданных о здоровье со всеми требованиями 152-ФЗ.
 */
export function Urgent() {
  return (
    <Section id="urgent" className="bg-accent-surface">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div>
            <h2 className="text-headline">{urgent.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{urgent.lead}</p>

            {/* Мессенджеры рисуются, только если канал заведён у салона:
                у клона без WhatsApp иначе получилась бы кнопка в никуда.
                Телефон есть всегда — он обязательное поле. */}
            <div className="mt-7 flex flex-wrap gap-2">
              {salon.whatsapp ? (
                <Button asChild variant="accent" size="lg">
                  <a href={salon.whatsapp} target="_blank" rel="noreferrer noopener">
                    <MessageCircle aria-hidden="true" />
                    WhatsApp
                  </a>
                </Button>
              ) : null}
              {salon.telegram ? (
                <Button asChild variant="outline" size="lg" className="bg-card">
                  <a href={salon.telegram} target="_blank" rel="noreferrer noopener">
                    <Send aria-hidden="true" />
                    Telegram
                  </a>
                </Button>
              ) : null}
              {salon.vk ? (
                <Button asChild variant="outline" size="lg" className="bg-card">
                  <a href={salon.vk} target="_blank" rel="noreferrer noopener">
                    ВКонтакте
                  </a>
                </Button>
              ) : null}
              <Button
                asChild
                variant={salon.messenger ? "outline" : "accent"}
                size="lg"
                className={salon.messenger ? "bg-card" : undefined}
              >
                <a href={salon.phoneHref}>
                  <Phone aria-hidden="true" />
                  Позвонить
                </a>
              </Button>
            </div>
          </div>
        </Reveal>

        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            С чем приходят срочно
          </p>

          <Stagger className="mt-5 grid gap-2.5">
            {urgent.cases.map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-sm leading-relaxed">{item}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <p className="mt-5 border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-muted-foreground">
              {urgent.note}
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
