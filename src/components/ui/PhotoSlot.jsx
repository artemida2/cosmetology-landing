import { cn } from "@/lib/utils"

/**
 * Место под РЕАЛЬНОЕ фото.
 *
 * Стоковые картинки красивых интерьеров в этой нише работают против сайта:
 * клиент считывает их за секунду и делает вывод, что настоящее помещение
 * показывать не хотят. Поэтому вместо стока — честный оформленный слот
 * с подписью, что сюда встаёт.
 *
 * Появилось настоящее фото — передайте `src` и `alt`: подпись слота уйдёт
 * сама, разметка и пропорции останутся теми же.
 */

const TINTS = {
  primary: "from-primary/25 via-secondary to-accent-surface",
  accent: "from-accent/22 via-accent-surface to-secondary",
  ink: "from-ink/22 via-secondary to-muted",
  muted: "from-muted via-secondary to-accent-surface/60",
}

export function PhotoSlot({
  label,
  hint,
  className,
  tint = "muted",
  ratio = "4 / 3",
  src,
  alt,
  children,
}) {
  const hasPhoto = Boolean(src)

  return (
    <div
      style={{ aspectRatio: ratio }}
      className={cn(
        "relative isolate overflow-hidden rounded-card border border-border",
        "bg-gradient-to-br",
        TINTS[tint] ?? TINTS.muted,
        className,
      )}
    >
      {/* Мягкие органические пятна — чтобы слот не выглядел «сломанной картинкой» */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-70 surface-grain"
      />

      {hasPhoto ? (
        <img
          src={src}
          alt={alt ?? ""}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      {children}

      {!hasPhoto && label ? (
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="inline-flex flex-col rounded-lg bg-card/85 px-3 py-2 backdrop-blur-sm">
            <span className="text-2xs font-medium uppercase tracking-widest text-muted-foreground">
              Место под фото
            </span>
            <span className="text-sm font-medium text-foreground">{label}</span>
            {hint ? (
              <span className="mt-0.5 text-xs text-muted-foreground">{hint}</span>
            ) : null}
          </p>
        </div>
      ) : null}
    </div>
  )
}
