import { MapPin, Clock, Phone, MessageCircle, Send } from "lucide-react"
import { Section } from "@/components/layout/Section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion/Reveal"
import { PhotoSlot } from "@/components/ui/PhotoSlot"
import { salon } from "@/data"

/**
 * Контакты без формы. Прямые ссылки закрывают и «горит», и «сравнивает»:
 * первой нужен мгновенный ответ, второй — возможность задать вопрос текстом,
 * не дозваниваясь и не оставляя телефон незнакомым людям.
 *
 * Отсутствие формы заодно снимает необходимость собирать письменное согласие
 * на обработку данных о здоровье — специальную категорию по 152-ФЗ.
 */
export function Contacts() {
  return (
    <Section id="contacts">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div>
            <h2 className="text-headline">Как нас найти</h2>

            <dl className="mt-8 space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-sm text-muted-foreground">Адрес</dt>
                  <dd className="mt-0.5">
                    <a
                      href={salon.mapLink}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-6 items-center font-medium underline underline-offset-4"
                    >
                      {salon.city}, {salon.address}
                    </a>
                    <p className="mt-1 text-sm text-muted-foreground">{salon.addressNote}</p>
                  </dd>
                </div>
              </div>

              {salon.hours ? (
                <div className="flex gap-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-sm text-muted-foreground">Часы работы</dt>
                    <dd className="mt-0.5 font-medium">{salon.hours}</dd>
                  </div>
                </div>
              ) : null}

              <div className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-sm text-muted-foreground">Телефон</dt>
                  <dd className="mt-0.5">
                    <a
                      href={salon.phoneHref}
                      className="inline-flex min-h-6 items-center font-medium underline underline-offset-4"
                    >
                      {salon.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Канал может быть не заведён — тогда кнопки просто нет. */}
            <div className="mt-9 flex flex-wrap gap-2">
              {salon.whatsapp ? (
                <Button asChild size="lg" variant="accent">
                  <a href={salon.whatsapp} target="_blank" rel="noreferrer noopener">
                    <MessageCircle aria-hidden="true" />
                    Написать в WhatsApp
                  </a>
                </Button>
              ) : null}
              {salon.telegram ? (
                <Button asChild size="lg" variant="outline">
                  <a href={salon.telegram} target="_blank" rel="noreferrer noopener">
                    <Send aria-hidden="true" />
                    Telegram
                  </a>
                </Button>
              ) : null}
              {salon.vk ? (
                <Button asChild size="lg" variant="outline">
                  <a href={salon.vk} target="_blank" rel="noreferrer noopener">
                    ВКонтакте
                  </a>
                </Button>
              ) : null}
            </div>

            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Формы «оставьте телефон — мы перезвоним» здесь нет намеренно. Быстрее
              написать и получить ответ текстом, чем ждать звонка неизвестно когда.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <PhotoSlot
            tint="accent"
            ratio="1 / 1"
            label="Карта или фото входа"
            hint="Виджет Яндекс.Карт либо снимок двери и вывески"
          />
        </Reveal>
      </div>
    </Section>
  )
}
