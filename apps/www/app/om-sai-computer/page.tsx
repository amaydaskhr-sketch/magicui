import type { Metadata } from "next"

import { CONTACT } from "./content"
import { ModePicker } from "./mode-picker"

export const metadata: Metadata = {
  title: "Om Sai Computer – Computer sales, repair and training",
  description:
    "Buy laptops and desktops, get your computer repaired, or learn MS Office, Tally and programming at Om Sai Computer.",
}

const REASONS = [
  {
    title: "One shop for everything",
    text: "Buy a laptop, get it set up, and learn to use it, all under one roof.",
  },
  {
    title: "Honest advice",
    text: "If a repair costs more than the machine is worth, we say so.",
  },
  {
    title: "Written quotes",
    text: "Every repair and sale comes with a clear, itemised bill.",
  },
] as const

export default function OmSaiComputerPage() {
  return (
    <div className="om-root min-h-screen bg-[#E6ECF1] text-[#101B33]">
      <style>{`
        @keyframes om-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .om-panel{animation:om-in .35s ease-out both}
        .om-grid{background-image:linear-gradient(#101B33 1px,transparent 1px),linear-gradient(90deg,#101B33 1px,transparent 1px);background-size:32px 32px}
        @media (prefers-reduced-motion:reduce){.om-panel{animation:none}.om-root *{transition:none!important}}
      `}</style>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          className="flex items-baseline gap-2 rounded outline-none focus-visible:ring-4 focus-visible:ring-[#F5B301]/70"
        >
          <span className="text-2xl font-black tracking-tight">
            Om Sai Computer
          </span>
          <span
            lang="hi"
            className="hidden text-sm text-[#101B33]/60 sm:inline"
          >
            ॐ साई कंप्यूटर
          </span>
        </a>
        <nav
          aria-label="Primary"
          className="flex items-center gap-5 text-sm font-semibold"
        >
          <a href="#why" className="hidden hover:underline sm:inline">
            Why us
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#101B33] px-5 py-2.5 text-white outline-none hover:bg-[#1c2d52] focus-visible:ring-4 focus-visible:ring-[#F5B301]/70"
          >
            Visit the shop
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="om-grid pointer-events-none absolute inset-0 opacity-[0.045]"
          />
          <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-28">
            <p className="mb-8 max-w-xl text-xl leading-snug font-medium text-[#101B33]/80 sm:text-2xl">
              Your neighbourhood computer shop and training centre. Pick what
              you need today.
            </p>
            <ModePicker />
          </div>
        </section>

        <section
          id="why"
          className="border-y-2 border-[#101B33] bg-[#101B33] text-white"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
            {REASONS.map((r) => (
              <div key={r.title}>
                <h2 className="text-2xl font-bold text-[#F5B301]">{r.title}</h2>
                <p className="mt-3 max-w-xs leading-relaxed text-white/80">
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                Come by, or call ahead.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[#101B33]/75">
                Walk in with your laptop, your questions or your child who wants
                to learn computers. We&apos;ll sort it out together.
              </p>
            </div>
            <dl className="grid gap-6 rounded-3xl border-2 border-[#101B33] bg-white p-7 shadow-[0_8px_0_0_#101B33] sm:p-9">
              <div>
                <dt className="text-sm font-semibold text-[#101B33]/60">
                  Call
                </dt>
                <dd className="mt-1 text-2xl font-bold">{CONTACT.phone}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#101B33]/60">
                  WhatsApp
                </dt>
                <dd className="mt-1 text-2xl font-bold">{CONTACT.whatsapp}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#101B33]/60">
                  Address
                </dt>
                <dd className="mt-1 text-lg">{CONTACT.address}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#101B33]/60">
                  Open
                </dt>
                <dd className="mt-1 text-lg">{CONTACT.hours}</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#101B33]/15 px-5 py-8 text-center text-sm text-[#101B33]/60">
        © {new Date().getFullYear()} Om Sai Computer
      </footer>
    </div>
  )
}
