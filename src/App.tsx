import { useState, useRef } from "react"
import sandraPhoto from "@/imports/WhatsApp_Image_2026-06-12_at_3.53.44_PM.jpeg"

const NAV_ITEMS = [
  { label: "Clothing", href: "#clothing" },
  { label: "Fashion", href: "#fashion" },
  { label: "Lifestyle", href: "#lifestyle" },
  { label: "Retail", href: "#retail" },
  { label: "FMCG", href: "#fmcg" },
  { label: "Finance", href: "#finance" },
  { label: "Technology", href: "#technology" },
  { label: "Collaborations", href: "#collaborations" },
]

interface WorkItem {
  img: string
  alt: string
  label: string
  year: string
}

interface Section {
  id: string
  title: string
  subtitle: string
  tag: string
  items: WorkItem[]
}

const SECTIONS: Section[] = [
  {
    id: "clothing",
    title: "Clothing Brand",
    subtitle: "Visual identity edits for apparel brands — product retouching, lookbook composition, and campaign colour grading.",
    tag: "01 — CLOTHING BRAND",
    items: [
      {
        img: "https://images.unsplash.com/photo-1777901513124-aba5eb12110d?w=700&h=900&fit=crop&auto=format",
        alt: "Young woman in white t-shirt and black pants posing",
        label: "SS25 Campaign — Clean Basics",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1783379793564-4507f62122c8?w=700&h=900&fit=crop&auto=format",
        alt: "Young black man in patterned jacket adjusting tie",
        label: "Heritage Collection — Editorial",
        year: "2024",
      },
      {
        img: "https://images.unsplash.com/photo-1783379799523-805e1728de50?w=700&h=900&fit=crop&auto=format",
        alt: "Woman wearing green patterned jacket with white collar",
        label: "Print Revival — Lookbook",
        year: "2024",
      },
      {
        img: "https://images.unsplash.com/photo-1682704786682-a410529ec7b0?w=700&h=900&fit=crop&auto=format",
        alt: "A man in an orange shirt sitting on the ground",
        label: "Street Palette — AW24",
        year: "2024",
      },
    ],
  },
  {
    id: "fashion",
    title: "Fashion",
    subtitle: "High-fashion editorial retouching — skin work, composite backgrounds, creative colour treatment, and magazine-grade finishing.",
    tag: "02 — FASHION",
    items: [
      {
        img: "https://images.unsplash.com/photo-1606132653399-36248f2e2a99?w=700&h=900&fit=crop&auto=format",
        alt: "Woman in black and white dress standing near door",
        label: "Monochrome Mood — Vogue Pitch",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1774254379215-aebb016e7d27?w=700&h=900&fit=crop&auto=format",
        alt: "Woman outside a store at night",
        label: "Night City — After Dark Series",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1771919358565-059d9348b50b?w=700&h=900&fit=crop&auto=format",
        alt: "Two men with clothes rack and newspapers",
        label: "Backstage — Pre-Show Portraits",
        year: "2024",
      },
      {
        img: "https://images.unsplash.com/photo-1756277242553-147261b654d5?w=700&h=900&fit=crop&auto=format",
        alt: "Man in white suit with luxury shopping bags",
        label: "Luxury Codes — Brand Campaign",
        year: "2024",
      },
    ],
  },
  {
    id: "lifestyle",
    title: "Lifestyle",
    subtitle: "Aspirational imagery retouched for social and print — colour harmony, scene-building, and mood-consistent grading.",
    tag: "03 — LIFESTYLE",
    items: [
      {
        img: "https://images.unsplash.com/photo-1763069228076-c7e3995e1769?w=700&h=900&fit=crop&auto=format",
        alt: "People walk past Gucci advertisements at night",
        label: "Urban Night — City Portraits",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1761052677690-a89b46343aec?w=700&h=900&fit=crop&auto=format",
        alt: "Silhouette of man in front of Louis Vuitton store",
        label: "Luxury Living — Aspirational Set",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1776802792422-6f436418ec56?w=700&h=900&fit=crop&auto=format",
        alt: "Ornate building interior with a Prada store entrance",
        label: "Architecture of Desire — Interiors",
        year: "2024",
      },
    ],
  },
  {
    id: "retail",
    title: "Retail",
    subtitle: "Product-focused imagery for e-commerce and in-store — clean backgrounds, shadow consistency, and visual merchandising layouts.",
    tag: "04 — RETAIL",
    items: [
      {
        img: "https://images.unsplash.com/photo-1770385802963-022a30739d61?w=700&h=600&fit=crop&auto=format",
        alt: "Red taxi passes Tiffany & Co. store",
        label: "Window Display — Jewellery Retail",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1756277242553-147261b654d5?w=700&h=600&fit=crop&auto=format",
        alt: "Man in white suit with luxury shopping bags",
        label: "Bag Campaign — Retail Launch",
        year: "2024",
      },
      {
        img: "https://images.unsplash.com/photo-1776802792422-6f436418ec56?w=700&h=600&fit=crop&auto=format",
        alt: "Prada store entrance in ornate interior",
        label: "Store Ambience — Brand Refresh",
        year: "2024",
      },
    ],
  },
  {
    id: "fmcg",
    title: "FMCG",
    subtitle: "Packshot retouching and on-shelf visual hierarchy — colour accuracy, label sharpening, and composite placement on lifestyle contexts.",
    tag: "05 — FMCG",
    items: [
      {
        img: "https://images.unsplash.com/photo-1757802868665-60b771aa399b?w=700&h=600&fit=crop&auto=format",
        alt: "Three cartons of Amul Gold condensed milk",
        label: "Dairy Aisle — Packshot Series",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1757802868665-60b771aa399b?w=700&h=600&fit=crop&auto=format&sat=-30&bri=10",
        alt: "Consumer goods product photography",
        label: "Retail Display — Category Visual",
        year: "2024",
      },
      {
        img: "https://images.unsplash.com/photo-1757802868665-60b771aa399b?w=700&h=600&fit=crop&auto=format&hue-rotate=20",
        alt: "FMCG product lineup",
        label: "Campaign Pack — FMCG Brand",
        year: "2024",
      },
    ],
  },
  {
    id: "finance",
    title: "Finance",
    subtitle: "Corporate and brand photography for financial institutions — authoritative colour treatment, executive portraits, and print-ready retouching.",
    tag: "06 — FINANCE",
    items: [
      {
        img: "https://images.unsplash.com/photo-1732723417727-ae6d8d019ab8?w=700&h=600&fit=crop&auto=format",
        alt: "A car driving down a street next to tall buildings",
        label: "Financial District — Cityscape",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1656189368832-43a6dd24f18f?w=700&h=600&fit=crop&auto=format",
        alt: "A man sitting at a desk",
        label: "Executive Portrait — Annual Report",
        year: "2024",
      },
      {
        img: "https://images.unsplash.com/photo-1642515561103-c7d7c943f6cb?w=700&h=600&fit=crop&auto=format",
        alt: "Black and white photo of a Rabobank building",
        label: "Brand Architecture — Identity Shoot",
        year: "2024",
      },
    ],
  },
  {
    id: "technology",
    title: "Technology",
    subtitle: "Dark-mode product photography and device composites — specular highlight control, material rendering, and campaign image builds.",
    tag: "07 — TECHNOLOGY",
    items: [
      {
        img: "https://images.unsplash.com/photo-1761701391167-863560b27f5e?w=700&h=600&fit=crop&auto=format",
        alt: "Vintage camera illuminated by red light",
        label: "Hardware Hero — Product Launch",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1761005653849-74d20f95ecc2?w=700&h=600&fit=crop&auto=format",
        alt: "Red Sony headphones on a dark surface",
        label: "Audio Gear — Campaign Packshot",
        year: "2025",
      },
      {
        img: "https://images.unsplash.com/photo-1761005654036-ffe7410d5d2a?w=700&h=600&fit=crop&auto=format",
        alt: "Red illuminated headphones resting on a dark surface",
        label: "Cinematic Device — Mood Build",
        year: "2024",
      },
      {
        img: "https://images.unsplash.com/photo-1761005653827-9cd95fa1faee?w=700&h=600&fit=crop&auto=format",
        alt: "Red headphones rest on a closed book",
        label: "Lifestyle Tech — Contextual Edit",
        year: "2024",
      },
    ],
  },
]

const INFLUENCERS = [
  { handle: "@priya.singh_", followers: "284K", niche: "Fashion & Lifestyle", ig: "https://www.instagram.com/", avatar: "https://images.unsplash.com/photo-1606132653399-36248f2e2a99?w=120&h=120&fit=crop&auto=format" },
  { handle: "@karan.arora", followers: "512K", niche: "Streetwear & Culture", ig: "https://www.instagram.com/", avatar: "https://images.unsplash.com/photo-1783379793564-4507f62122c8?w=120&h=120&fit=crop&auto=format" },
  { handle: "@nayaab.looks", followers: "198K", niche: "Beauty & FMCG", ig: "https://www.instagram.com/", avatar: "https://images.unsplash.com/photo-1777901513124-aba5eb12110d?w=120&h=120&fit=crop&auto=format" },
  { handle: "@ritika.moves", followers: "890K", niche: "Fitness & Lifestyle", ig: "https://www.instagram.com/", avatar: "https://images.unsplash.com/photo-1783379799523-805e1728de50?w=120&h=120&fit=crop&auto=format" },
  { handle: "@sahil.edits", followers: "320K", niche: "Tech & Gadgets", ig: "https://www.instagram.com/", avatar: "https://images.unsplash.com/photo-1761005653849-74d20f95ecc2?w=120&h=120&fit=crop&auto=format" },
  { handle: "@zoya.brand", followers: "147K", niche: "Retail & Luxury", ig: "https://www.instagram.com/", avatar: "https://images.unsplash.com/photo-1756277242553-147261b654d5?w=120&h=120&fit=crop&auto=format" },
  { handle: "@devraj.finance", followers: "230K", niche: "Finance & Business", ig: "https://www.instagram.com/", avatar: "https://images.unsplash.com/photo-1656189368832-43a6dd24f18f?w=120&h=120&fit=crop&auto=format" },
  { handle: "@layla.creative", followers: "410K", niche: "Art & Fashion", ig: "https://www.instagram.com/", avatar: "https://images.unsplash.com/photo-1771919358565-059d9348b50b?w=120&h=120&fit=crop&auto=format" },
]

function WorkGrid({ items }: { items: WorkItem[] }) {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
      {items.map((item, i) => (
        <div
          key={i}
          className="relative overflow-hidden cursor-pointer group bg-[#0f0f0f]"
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          style={{ aspectRatio: "3/4" }}
        >
          <img
            src={item.img}
            alt={item.alt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 transition-opacity duration-400"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
              opacity: hovered === i ? 1 : 0.5,
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
            <p className="font-mono-dm text-[10px] text-[#c8a96e] tracking-widest mb-1">{item.year}</p>
            <p className="font-display text-sm text-white leading-snug">{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function SectionBlock({ section, index }: { section: Section; index: number }) {
  return (
    <section id={section.id} className="border-t border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          <div className="md:col-span-3">
            <p className="font-mono-dm text-[10px] tracking-[0.2em] text-[#c8a96e] mb-3">{section.tag}</p>
          </div>
          <div className="md:col-span-5">
            <h2 className="font-display text-4xl md:text-5xl font-700 leading-tight mb-4">{section.title}</h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-sm text-white/50 leading-relaxed mt-1">{section.subtitle}</p>
          </div>
        </div>
        <WorkGrid items={section.items} />
      </div>
    </section>
  )
}

function InfluencerCard({ inf }: { inf: typeof INFLUENCERS[0] }) {
  return (
    <a
      href={inf.ig}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center text-center p-6 border border-white/10 hover:border-[#c8a96e]/60 transition-colors duration-300 bg-[#0f0f0f] hover:bg-[#141414]"
    >
      <div className="relative w-16 h-16 rounded-full overflow-hidden mb-4 ring-2 ring-transparent group-hover:ring-[#c8a96e] transition-all duration-300">
        <img src={inf.avatar} alt={inf.handle} className="w-full h-full object-cover" />
      </div>
      <p className="font-display text-sm font-600 text-white mb-1">{inf.handle}</p>
      <p className="font-mono-dm text-[10px] text-[#c8a96e] tracking-widest mb-2">{inf.followers}</p>
      <p className="text-xs text-white/40">{inf.niche}</p>
      <div className="mt-4 flex items-center gap-1.5 text-[#c8a96e] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
        </svg>
        <span className="font-mono-dm text-[10px] tracking-widest">VIEW PROFILE</span>
      </div>
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  return (
    <div className="min-h-screen bg-[#080808] text-[#f0ede8]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#080808]/90 backdrop-blur-sm">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
          <a href="#" className="font-display text-sm font-600 tracking-wide">
            Portfolio<span className="text-[#c8a96e]">.</span>
          </a>
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono-dm text-[10px] tracking-[0.15em] text-white/40 hover:text-[#c8a96e] transition-colors duration-200"
              >
                {item.label.toUpperCase()}
              </a>
            ))}
          </div>
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white/60 hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#0a0a0a] border-t border-white/5 px-6 py-6 flex flex-col gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono-dm text-xs tracking-widest text-white/50 hover:text-[#c8a96e] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.label.toUpperCase()}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <header ref={heroRef} className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-14">
        <div className="absolute inset-0">
          <img
            src={sandraPhoto}
            alt="Sandra — AI Image & Video Editor"
            className="w-full h-full object-cover" style={{ objectPosition: "center 25%" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #080808 15%, rgba(8,8,8,0.4) 45%, rgba(8,8,8,0.05) 75%, transparent 100%)" }} />
        </div>

        <div className="relative max-w-screen-xl mx-auto px-6 md:px-12 pb-20 md:pb-28 w-full">
          <p className="font-mono-dm text-[10px] tracking-[0.3em] text-[#c8a96e] mb-6">CREATIVE MEDIA EDITOR — BRAND &amp; MARKETING</p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-[110px] font-900 leading-[0.92] tracking-tight mb-8 max-w-4xl">
            Hi, I am<br />
            <em className="not-italic text-[#c8a96e]">Sandra</em>
          </h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              I am an AI image and video editor — specialising in brand visuals, creative retouching, and content production across fashion, lifestyle, retail, and beyond.
            </p>
            <a href="#clothing" className="inline-flex items-center gap-3 border border-[#c8a96e]/40 hover:border-[#c8a96e] text-[#c8a96e] px-6 py-3 font-mono-dm text-[10px] tracking-[0.2em] transition-colors duration-300 self-start md:self-auto">
              VIEW WORK
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 6h8M6 2l4 4-4 4"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute right-8 bottom-10 hidden md:flex flex-col items-center gap-3 text-white/20">
          <span className="font-mono-dm text-[9px] tracking-[0.3em] [writing-mode:vertical-rl]">SCROLL</span>
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 w-full h-4 bg-[#c8a96e] animate-bounce" />
          </div>
        </div>
      </header>

      {/* Stats bar */}
      <div className="border-y border-white/5 bg-[#0a0a0a]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { val: "7+", label: "Brand Verticals" },
            { val: "200+", label: "Images Edited" },
            { val: "30+", label: "Brand Clients" },
            { val: "8", label: "Influencers" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-700 text-[#c8a96e]">{stat.val}</p>
              <p className="font-mono-dm text-[10px] tracking-widest text-white/30 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Work sections */}
      {SECTIONS.map((section, index) => (
        <SectionBlock key={section.id} section={section} index={index} />
      ))}

      {/* Influencer Collaborations */}
      <section id="collaborations" className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14">
            <div className="md:col-span-3">
              <p className="font-mono-dm text-[10px] tracking-[0.2em] text-[#c8a96e] mb-3">08 — COLLABORATIONS</p>
            </div>
            <div className="md:col-span-5">
              <h2 className="font-display text-4xl md:text-5xl font-700 leading-tight mb-4">Influencer<br /><em className="not-italic text-white/30">Network</em></h2>
            </div>
            <div className="md:col-span-4">
              <p className="text-sm text-white/50 leading-relaxed mt-1">
                Creators I've collaborated with — providing retouched and edited imagery for their brand deals, sponsored content, and personal projects.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-px bg-white/5">
            {INFLUENCERS.map((inf, i) => (
              <InfluencerCard key={i} inf={inf} />
            ))}
          </div>

          <p className="font-mono-dm text-[10px] tracking-[0.15em] text-white/20 mt-8 text-center">
            CLICK ANY CARD TO VISIT THEIR INSTAGRAM PROFILE
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050505]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-600">Portfolio<span className="text-[#c8a96e]">.</span></p>
            <p className="font-mono-dm text-[10px] tracking-widest text-white/20 mt-1">CREATIVE MEDIA EDITOR</p>
          </div>
          <p className="font-mono-dm text-[10px] tracking-widest text-white/20">© {new Date().getFullYear()} — ALL RIGHTS RESERVED</p>
        </div>
      </footer>
    </div>
  )
}
