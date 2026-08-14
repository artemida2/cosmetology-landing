import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { Menu, X, Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { nav, salon } from "@/data"
import { DURATION, EASE, layoutSpring } from "@/lib/motion"

export function Header() {
  const [open, setOpen] = useState(false)
  const shouldReduce = useReducedMotion()

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-5 sm:px-8">
        <a href="#top" className="flex shrink-0 items-baseline gap-2">
          <span className="font-display text-xl font-semibold tracking-tight">{salon.name}</span>
          <span className="hidden text-xs text-muted-foreground sm:inline">{salon.tagline}</span>
        </a>

        <nav className="ml-auto hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-6 items-center py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* На мобильном связь остаётся в шапке иконками, а не прячется в бургер:
            персона «горит» не станет открывать меню, она уйдёт на следующий сайт. */}
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href={salon.phoneHref}
            aria-label={`Позвонить: ${salon.phone}`}
            // min-w-11 нужен вместе с min-h-11: на телефоне внутри остаётся
            // одна иконка 16px, и цель получалась 41×44 вместо 44×44.
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm font-medium sm:min-h-6 sm:min-w-0 sm:border-0 sm:px-0"
          >
            <Phone className="size-4 text-primary" aria-hidden="true" />
            <span className="hidden sm:inline">{salon.phone}</span>
          </a>
          <Button asChild size="sm" variant="accent" className="h-11 min-w-11 sm:h-9 sm:min-w-0">
            {/* primaryHref — первый заведённый канал, иначе телефон. */}
            <a
              href={salon.primaryHref}
              target={salon.messenger ? "_blank" : undefined}
              rel={salon.messenger ? "noreferrer noopener" : undefined}
            >
              <MessageCircle className="sm:hidden" aria-hidden="true" />
              <span className="hidden sm:inline">Написать</span>
              {/* Канал у точек разный — подпись для экранного диктора
                  нейтральная, иначе она обещала бы WhatsApp там, где его нет. */}
              <span className="sr-only sm:hidden">
                {salon.messenger ? "Написать в мессенджер" : `Позвонить: ${salon.phone}`}
              </span>
            </a>
          </Button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={shouldReduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={shouldReduce ? { duration: 0 } : { ...layoutSpring, opacity: { duration: DURATION.micro } }}
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <ul className="mx-auto grid w-full max-w-6xl gap-1 px-5 py-4 sm:px-8">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={shouldReduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: shouldReduce ? 0 : 0.03 * i, duration: DURATION.fast, ease: EASE.out }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-lg px-2 text-base"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <li className="mt-2 flex gap-2">
                {salon.whatsapp ? (
                  <Button asChild variant="accent" className="flex-1">
                    <a href={salon.whatsapp} target="_blank" rel="noreferrer noopener">
                      WhatsApp
                    </a>
                  </Button>
                ) : null}
                <Button
                  asChild
                  variant={salon.messenger ? "outline" : "accent"}
                  className="flex-1"
                >
                  <a href={salon.phoneHref}>Позвонить</a>
                </Button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
