import { useId, useState } from "react"
import { cn } from "@/lib/utils"
import { PhotoSlot } from "@/components/ui/PhotoSlot"

/**
 * Сравнение «до / после» шторкой.
 *
 * Управление сделано нативным <input type="range">, а не перетаскиванием мыши:
 * так оно работает с клавиатуры и с экранным диктором без единой строчки
 * ARIA-костылей. Ползунок визуально спрятан, а его «ручка» нарисована поверх.
 *
 * Анимаций здесь намеренно нет: движение полностью в руках пользователя,
 * поэтому prefers-reduced-motion на компонент не влияет.
 *
 * Без `before` и `after` показывает оформленные слоты — шторка при этом
 * работает, и заказчик видит саму интеракцию до того, как появятся фото.
 */
export function CompareSlider({ caption, meta, className, before, after }) {
  const [value, setValue] = useState(50)
  const id = useId()

  return (
    <figure className={cn("group", className)}>
      <div className="relative isolate overflow-hidden rounded-card border border-border">
        {/* «После» — нижний слой */}
        <PhotoSlot
          tint="primary"
          ratio="4 / 3"
          className="rounded-none border-0"
          src={after}
          alt={after ? `${caption}: после` : undefined}
        >
          <span className="absolute right-3 top-3 rounded-md bg-card/85 px-2 py-1 text-2xs font-medium uppercase tracking-widest backdrop-blur-sm">
            После
          </span>
        </PhotoSlot>

        {/* «До» — верхний слой, обрезается шторкой */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
          aria-hidden="true"
        >
          <PhotoSlot
            tint="muted"
            ratio="4 / 3"
            className="h-full rounded-none border-0"
            src={before}
            alt=""
          >
            <span className="absolute left-3 top-3 rounded-md bg-card/85 px-2 py-1 text-2xs font-medium uppercase tracking-widest backdrop-blur-sm">
              До
            </span>
          </PhotoSlot>
        </div>

        {/* Линия раздела */}
        <div
          aria-hidden="true"
          style={{ left: `${value}%` }}
          className="absolute inset-y-0 w-px -translate-x-1/2 bg-card shadow-[0_0_0_1px_oklch(0_0_0/0.08)]"
        >
          <span className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-xs font-semibold">
            ⇄
          </span>
        </div>

        <label htmlFor={id} className="sr-only">
          {caption}: перетащите шторку, чтобы сравнить фото до и после
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent
                     focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50
                     [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-10
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-transparent
                     [&::-moz-range-thumb]:h-full [&::-moz-range-thumb]:w-10
                     [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent"
        />
      </div>

      <figcaption className="mt-3">
        <p className="text-sm font-medium">{caption}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{meta}</p>
      </figcaption>
    </figure>
  )
}
