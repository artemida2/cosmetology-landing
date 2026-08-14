import { cn } from "@/lib/utils"
import { DISCLAIMER } from "@/data/content"

/**
 * Оговорка по ст. 24 ФЗ «О рекламе».
 *
 * Требуется рядом с любым упоминанием медицинской услуги, а не одной строкой
 * в подвале. Шрифт должен быть читаемым — мелким его делать нельзя, это
 * отдельное нарушение. Поэтому минимум text-xs и полноценный контраст.
 */
export function Disclaimer({ className, tone = "default" }) {
  return (
    <p
      className={cn(
        "text-xs leading-relaxed",
        tone === "ink" ? "text-ink-muted" : "text-muted-foreground",
        className,
      )}
    >
      {DISCLAIMER}
    </p>
  )
}
