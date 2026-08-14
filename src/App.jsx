import { useState } from "react"
import { ScrollProgress } from "@/components/motion/ScrollProgress"
import { Header } from "@/sections/Header"
import { Hero } from "@/sections/Hero"
import { Urgent } from "@/sections/Urgent"
import { Services } from "@/sections/Services"
import { Masters } from "@/sections/Masters"
import { Process } from "@/sections/Process"
import { BeforeAfter } from "@/sections/BeforeAfter"
import { Safety } from "@/sections/Safety"
import { Faq } from "@/sections/Faq"
import { Reviews } from "@/sections/Reviews"
import { Contacts } from "@/sections/Contacts"
import { Footer } from "@/sections/Footer"
import { PrivacyDialog } from "@/components/legal/PrivacyDialog"
import { CookieNotice } from "@/components/legal/CookieNotice"
import { asset } from "@/data"

/**
 * Порядок секций собран под три портрета аудитории:
 *
 *  Hero        — общий вход, снимает главное возражение ниши (непрозрачность)
 *  Urgent      — «горит»: мессенджер сразу, до всякого маркетинга
 *  Services    — «сравнивает осознанно»: аппарат, полная цена, честная строка
 *  Masters     — за инъекциями идут к врачу, а не к бренду
 *  Process     — что физически произойдёт, включая неприятное
 *  BeforeAfter — с числом процедур и сроком, иначе фото ничего не значат
 *  Safety      — стерильность и лицензия
 *  Faq         — бытовые вопросы, которых нет у конкурентов
 *  Reviews     — только со ссылкой на площадку
 *  Contacts    — прямые ссылки, без формы «мы перезвоним»
 */
export default function App() {
  const [policyOpen, setPolicyOpen] = useState(false)
  const openPolicy = () => setPolicyOpen(true)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:ring-[3px] focus:ring-ring/50"
      >
        Перейти к содержанию
      </a>

      {/* Зерно бумаги поверх всей страницы. Лежит на отдельном узле, а не
          на body, чтобы не мешать stacking-контексту липких секций. */}
      <div
        aria-hidden="true"
        className="page-grain"
        style={{ "--grain-src": `url(${asset("grain.webp")})` }}
      />

      <ScrollProgress />
      <Header />

      <main id="main">
        <Hero />
        <Urgent />
        <Services />
        <Masters />
        <Process />
        <BeforeAfter />
        <Safety />
        <Faq />
        <Reviews />
        <Contacts />
      </main>

      <Footer onOpenPolicy={openPolicy} />

      <PrivacyDialog open={policyOpen} onClose={() => setPolicyOpen(false)} />
      <CookieNotice onOpenPolicy={openPolicy} />
    </>
  )
}
