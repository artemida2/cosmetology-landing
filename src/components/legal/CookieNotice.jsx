import { useEffect, useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { DURATION, EASE } from "@/lib/motion"

const KEY = "cookie-notice-dismissed"

/**
 * Уведомление об использовании cookie.
 *
 * Отдельного закона про cookie-баннеры в РФ нет, но метаданные посетителя
 * фактически используются для аналитики и могут быть увязаны с личностью,
 * поэтому медицинские сайты публикуют уведомление в рамках 152-ФЗ.
 *
 * Баннер не блокирует страницу и не требует согласия кликом — он информирует.
 */
export function CookieNotice({ onOpenPolicy }) {
  const [visible, setVisible] = useState(false)
  const shouldReduce = useReducedMotion()

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  function dismiss() {
    setVisible(false)
    try {
      localStorage.setItem(KEY, "1")
    } catch {
      /* приватный режим — просто скроем на эту сессию */
    }
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: shouldReduce ? 0 : DURATION.base, ease: EASE.out }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-2xl rounded-card border border-border bg-card p-4 shadow-lg sm:inset-x-6 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Сайт использует cookie для веб-аналитики.{" "}
              <button
                type="button"
                onClick={onOpenPolicy}
                className="inline-flex min-h-6 items-center py-1 font-medium text-foreground underline underline-offset-4"
              >
                Политика обработки данных
              </button>
            </p>
            <Button size="sm" onClick={dismiss} className="shrink-0 sm:ml-auto">
              Понятно
            </Button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
