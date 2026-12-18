// Edit these before launch. Left as visible placeholders on purpose.
export const CONTACT = {
  phone: "+91 XXXXX XXXXX",
  whatsapp: "+91 XXXXX XXXXX",
  address: "Shop address, Landmark, City – PIN",
  hours: "Mon–Sat, 10:00 am – 8:00 pm",
} as const

export type Mode = "buy" | "fix" | "learn"

export const MODES = [
  {
    id: "buy",
    key: "Buy",
    headline: "Laptops and desktops, picked for how you work.",
    body: "Tell us your budget and what you do all day. We recommend one or two machines, not twenty.",
    items: [
      {
        title: "Laptops, new and refurbished",
        text: "Checked, cleaned and tested before they leave the counter.",
      },
      {
        title: "Custom desktops",
        text: "Built to order for office, study, editing or gaming.",
      },
      {
        title: "Printers, ink and toner",
        text: "Sales, refills and servicing for home and office printers.",
      },
      {
        title: "Accessories and storage",
        text: "Keyboards, mice, SSDs, pen drives, UPS, routers and cables.",
      },
      {
        title: "CCTV and networking",
        text: "Cameras, recorders and Wi-Fi set up at your shop or home.",
      },
    ],
    cta: "Ask for a quote",
  },
  {
    id: "fix",
    key: "Fix",
    headline: "Bring it in. We tell you what's wrong before we touch it.",
    body: "Every repair gets a job card, a clear quote and your approval first.",
    items: [
      {
        title: "Slow, hanging or won't start",
        text: "Clean-up, OS reinstall, SSD upgrade, virus removal.",
      },
      {
        title: "Screen, keyboard, battery, charger",
        text: "Replacement parts fitted and tested on the spot.",
      },
      {
        title: "Chip-level and motherboard faults",
        text: "For machines other shops have given up on.",
      },
      {
        title: "Data recovery and backup",
        text: "Recover files from failing drives; set up automatic backups.",
      },
      {
        title: "Annual maintenance (AMC)",
        text: "Scheduled visits for offices, clinics and schools.",
      },
    ],
    steps: [
      "Bring it in",
      "Free diagnosis",
      "Quote, you approve",
      "Repaired and tested",
    ],
    cta: "Book a repair",
  },
  {
    id: "learn",
    key: "Learn",
    headline: "Computer courses with real practice on real machines.",
    body: "Small batches, one computer per student, and a teacher who sits next to you.",
    items: [
      {
        title: "Basic computer and internet",
        text: "Start from zero: mouse, typing, email, UPI, online forms.",
      },
      {
        title: "MS Office and typing",
        text: "Word, Excel and PowerPoint for jobs and office work.",
      },
      {
        title: "Tally Prime with GST",
        text: "Accounts, billing, returns and reports for small business.",
      },
      {
        title: "Programming and web basics",
        text: "Python, HTML and CSS for school and college students.",
      },
      {
        title: "DTP and graphic design",
        text: "Photoshop, CorelDRAW and PageMaker for print and social media.",
      },
    ],
    cta: "Ask about batches",
  },
] as const
