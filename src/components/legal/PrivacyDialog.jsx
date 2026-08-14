import { useEffect, useRef } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { X } from "lucide-react"
import { salon } from "@/data"
import { DURATION, EASE } from "@/lib/motion"

/**
 * Политика обработки персональных данных.
 *
 * Для сайта, оказывающего медицинские услуги, её публикация обязательна:
 * отсутствие опубликованной политики — самостоятельный состав по 152-ФЗ.
 * Здесь она вынесена в модалку, чтобы лендинг остался одностраничным.
 *
 * ⚠️ Текст ниже — рыба. Перед публикацией его должен вычитать юрист под
 * конкретное юрлицо, перечень собираемых данных и используемую аналитику.
 */

/**
 * Реквизиты собираются из того, что заполнено. У части точек юрлица,
 * ОГРН и лицензии в данных пока нет, и подставлять «undefined» в текст
 * политики нельзя — как и падать на этом.
 */
const operator = [
  salon.legalName ? `Оператор — ${salon.legalName}` : `Оператор — ${salon.name}`,
  salon.ogrn && `ОГРН ${salon.ogrn}`,
  salon.inn && `ИНН ${salon.inn}`,
  `адрес: ${salon.city}, ${salon.address}`,
]
  .filter(Boolean)
  .join(", ")

const licenseLine = salon.license
  ? ` Медицинская лицензия № ${salon.license.number}${salon.license.date ? ` от ${salon.license.date}` : ""}.`
  : ""

const SECTIONS = [
  {
    title: "1. Кто обрабатывает данные",
    body: `${operator}.${licenseLine}`,
  },
  {
    title: "2. Какие данные собираются на сайте",
    body:
      "Сайт не содержит форм сбора контактов. При переходе в мессенджер или по телефонному номеру обработка данных происходит на стороне соответствующего сервиса и оператора связи. Сам сайт собирает обезличенные технические данные посещения: IP-адрес, тип устройства и браузера, источник перехода — через сервисы веб-аналитики.",
  },
  {
    title: "3. Данные о состоянии здоровья",
    body:
      "Сведения о состоянии здоровья относятся к специальной категории персональных данных. Они собираются только очно, при обращении в салон, на основании отдельного письменного информированного согласия с указанием конкретных целей: запись на приём, ведение карты процедур, расчёты, уведомления. Через сайт такие данные не передаются.",
  },
  {
    title: "4. Цели обработки",
    body:
      "Запись на процедуру и подтверждение визита; ведение карты процедур; расчёты за оказанные услуги; направление уведомлений о записи; исполнение требований законодательства о медицинской деятельности.",
  },
  {
    title: "5. Где хранятся данные",
    body:
      "Базы данных, содержащие персональные данные граждан Российской Федерации, размещаются на серверах, расположенных на территории Российской Федерации.",
  },
  {
    title: "6. Фото и видео",
    body:
      "Публикация узнаваемых изображений клиентов и сотрудников, включая пары фотографий «до и после», производится только при наличии отдельного письменного согласия. Согласие можно отозвать — материалы будут удалены с сайта и из социальных сетей.",
  },
  {
    title: "7. Cookie и аналитика",
    body:
      "Сайт использует файлы cookie и системы веб-аналитики для оценки посещаемости. Отключить их можно в настройках браузера; на работоспособность сайта это не влияет.",
  },
  {
    title: "8. Права субъекта данных",
    body:
      "Вы вправе получить сведения об обработке своих данных, потребовать их уточнения, блокирования или уничтожения, а также отозвать согласие. Обращение направляется по адресу оператора, указанному в разделе 1.",
  },
]

export function PrivacyDialog({ open, onClose }) {
  const shouldReduce = useReducedMotion()
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduce ? 0 : DURATION.fast }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-title"
            initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: shouldReduce ? 0 : DURATION.base, ease: EASE.out }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col rounded-t-card bg-card sm:rounded-card"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border p-6">
              <h2 id="privacy-title" className="text-2xl">
                Политика обработки персональных данных
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Закрыть"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              <p className="rounded-lg bg-secondary p-4 text-sm leading-relaxed">
                Демонстрационный текст. Перед публикацией реального сайта его должен
                вычитать юрист под конкретное юрлицо, перечень данных и используемую
                аналитику.
              </p>

              <div className="mt-6 space-y-6">
                {SECTIONS.map((section) => (
                  <section key={section.title}>
                    <h3 className="text-base font-semibold">{section.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {section.body}
                    </p>
                  </section>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
