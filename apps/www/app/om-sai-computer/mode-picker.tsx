"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

import { CONTACT, MODES, type Mode } from "./content"

const KEY_TILT = {
  buy: "-rotate-2",
  fix: "rotate-1",
  learn: "-rotate-1",
} as const

export function ModePicker() {
  const [active, setActive] = useState<Mode>("buy")
  const mode = MODES.find((m) => m.id === active) ?? MODES[0]

  return (
    <div>
      <div className="flex flex-wrap gap-3 sm:gap-5">
        {MODES.map((m) => {
          const pressed = m.id === active
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={pressed}
              aria-controls="om-panel"
              onClick={() => setActive(m.id)}
              className={cn(
                "group relative rounded-2xl border-2 border-[#101B33] px-7 pt-4 pb-5 text-4xl font-black tracking-tight transition-all duration-150 outline-none focus-visible:ring-4 focus-visible:ring-[#F5B301]/70 sm:px-10 sm:text-6xl",
                pressed
                  ? "translate-y-1.5 bg-[#F5B301] text-[#101B33] shadow-[0_0_0_0_#101B33]"
                  : "bg-white text-[#101B33] shadow-[0_8px_0_0_#101B33] hover:-translate-y-0.5 hover:shadow-[0_10px_0_0_#101B33]",
                !pressed && KEY_TILT[m.id]
              )}
            >
              {m.key}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-3 right-3 size-2 rounded-full transition-colors",
                  pressed ? "bg-[#0F8A5F]" : "bg-[#101B33]/20"
                )}
              />
            </button>
          )
        })}
      </div>

      <div
        id="om-panel"
        key={mode.id}
        className="om-panel mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
      >
        <div>
          <h2 className="max-w-md text-3xl leading-[1.1] font-bold tracking-tight text-balance text-[#101B33] sm:text-4xl">
            {mode.headline}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#101B33]/75">
            {mode.body}
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center rounded-full bg-[#101B33] px-7 py-3.5 text-base font-semibold text-white transition-colors outline-none hover:bg-[#1c2d52] focus-visible:ring-4 focus-visible:ring-[#F5B301]/70"
          >
            {mode.cta}
          </a>
        </div>

        <div>
          {"steps" in mode ? (
            <ol className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {mode.steps.map((s, i) => (
                <li
                  key={s}
                  className="rounded-xl border-2 border-dashed border-[#101B33]/40 bg-white/60 p-3 text-sm font-semibold text-[#101B33]"
                >
                  <span className="block text-xs font-medium text-[#101B33]/55">
                    Step {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          ) : null}
          <ul className="divide-y-2 divide-[#101B33]/10 border-y-2 border-[#101B33]/10">
            {mode.items.map((item) => (
              <li
                key={item.title}
                className="grid gap-1 py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8"
              >
                <h3 className="text-lg font-bold text-[#101B33]">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-[#101B33]/70">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[#101B33]/60">
            Visit us: {CONTACT.address}
          </p>
        </div>
      </div>
    </div>
  )
}
