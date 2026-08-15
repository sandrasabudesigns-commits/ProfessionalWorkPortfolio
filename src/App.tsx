import { useState } from "react"
import sandraPhoto from "@/imports/WhatsApp_Image_2026-06-12_at_3.53.44_PM.jpeg"

const NAV_ITEMS = [
  { label: "Intro", href: "#intro" },
  { label: "Works", href: "#works" },
  { label: "Social", href: "#social" },
]

interface WorkItem {
  img: string
  alt: string
  label: string
  year: string
}

interface Category {
  id: string
  tag: string
  title: string
  items: WorkItem[]
}

const CATEGORIES: Category[] = [
  {
    id: "clothing",
    tag: "01",
    title: "Clothing Brand",
    items: [
      { img: "https://images.unsplash.com/photo-1777901513124-aba5eb12110d?w=600&h=800&fit=crop&auto=format", alt: "Woman in white t-shirt posing", label: "SS25 Campaign — Clean Basics", year: "2025" },
      { img: "https://images.unsplash.com/photo-1783379793564-4507f62122c8?w=600&h=800&fit=crop&auto=format", alt: "Man in patterned jacket adjusting tie", label: "Heritage Collection — Editorial", year: "2024" },
      { img: "https://images.unsplash.com/photo-1783379799523-805e1728de50?w=600&h=800&fit=crop&auto=format", alt: "Woman in green patterned jacket", label: "Print Revival — Lookbook", year: "2024" },
      { img: "https://images.unsplash.com/photo-1682704786682-a410529ec7b0?w=600&h=800&fit=crop&auto=format", alt: "Man in orange shirt sitting", label: "Street Palette — AW24", year: "2024" },
    ],
  },
  {
    id: "fashion",
    tag: "02",
    title: "Fashion",
    items: [
      { img: "https://images.unsplash.com/photo-1606132653399-36248f2e2a99?w=600&h=800&fit=crop&auto=format", alt: "Woman in black and white dress", label: "Monochrome Mood — Vogue Pitch", year: "2025" },
      { img: "https://images.unsplash.com/photo-1774254379215-aebb016e7d27?w=600&h=800&fit=crop&auto=format", alt: "Woman outside store at night", label: "Night City — After Dark Series", year: "2025" },
      { img: "https://images.unsplash.com/photo-1771919358565-059d9348b50b?w=600&h=800&fit=crop&auto=format", alt: "Two men with clothes rack", label: "Backstage — Pre-Show Portraits", year: "2024" },
      { img: "https://images.unsplash.com/photo-1756277242553-147261b654d5?w=600&h=800&fit=crop&auto=format", alt: "Man in white suit with shopping bags", label: "Luxury Codes — Brand Campaign", year: "2024" },
    ],
  },
  {
    id: "lifestyle",
    tag: "03",
    title: "Lifestyle",
    items: [
      { img: "https://images.unsplash.com/photo-1763069228076-c7e3995e1769?w=600&h=800&fit=crop&auto=format", alt: "People walk past Gucci ads at night", label: "Urban Night — City Portraits", year: "2025" },
      { img: "https://images.unsplash.com/photo-1761052677690-a89b46343aec?w=600&h=800&fit=crop&auto=format", alt: "Silhouette in front of Louis Vuitton", label: "Luxury Living — Aspirational Set", year: "2025" },
      { img: "https://images.unsplash.com/photo-1776802792422-6f436418ec56?w=600&h=800&fit=crop&auto=format", alt: "Prada store entrance interior", label: "Architecture of Desire", year: "2024" },
    ],
  },
  {
    id: "retail",
    tag: "04",
    title: "Retail",
    items: [
      { img: "https://images.unsplash.com/photo-1770385802963-022a30739d61?w=600&h=800&fit=crop&auto=format", alt: "Tiffany store window", label: "Window Display — Jewellery Retail", year: "2025" },
      { img: "https://images.unsplash.com/photo-1756277242553-147261b654d5?w=600&h=800&fit=crop&auto=format", alt: "Man with luxury shopping bags", label: "Bag Campaign — Retail Launch", year: "2024" },
      { img: "https://images.unsplash.com/photo-1776802792422-6f436418ec56?w=600&h=800&fit=crop&auto=format", alt: "Prada store interior", label: "Store Ambience — Brand Refresh", year: "2024" },
    ],
  },
  {
    id: "fmcg",
    tag: "05",
    title: "FMCG",
    items: [
      { img: "https://images.unsplash.com/photo-1757802868665-60b771aa399b?w=600&h=800&fit=crop&auto=format", alt: "Amul condensed milk cartons", label: "Dairy Aisle — Packshot Series", year: "2025" },
      { img: "https://images.unsplash.com/photo-1757802868665-60b771aa399b?w=600&h=800&fit=crop&auto=format", alt: "Consumer goods product", label: "Retail Display — Category Visual", year: "2024" },
    ],
  },
  {
    id: "finance",
    tag: "06",
    title: "Finance",
    items: [
      { img: "https://images.unsplash.com/photo-1732723417727-ae6d8d019ab8?w=600&h=800&fit=crop&auto=format", alt: "Financial district cityscape", label: "Financial District — Cityscape", year: "2025" },
      { img: "https://images.unsplash.com/photo-1656189368832-43a6dd24f18f?w=600&h=800&fit=crop&auto=format", alt: "Man sitting at desk", label: "Executive Portrait — Annual Report", year: "2024" },
      { img: "https://images.unsplash.com/photo-1642515561103-c7d7c943f6cb?w=600&h=800&fit=crop&auto=format", alt: "Rabobank building", label: "Brand Architecture — Identity Shoot", year: "2024" },
    ],
  },
  {
    id: "technology",
    tag: "07",
    title: "Technology",
    items: [
      { img: "https://images.unsplash.com/photo-1761701391167-863560b27f5e?w=600&h=800&fit=crop&auto=format", alt: "Camera illuminated by red light", label: "Hardware Hero — Product Launch", year: "2025" },
      { img: "https://images.unsplash.com/photo-1761005653849-74d20f95ecc2?w=600&h=800&fit=crop&auto=format", alt: "Red Sony headphones dark surface", label: "Audio Gear — Campaign Packshot", year: "2025" },
      { img: "https://images.unsplash.com/photo-1761005654036-ffe7410d5d2a?w=600&h=800&fit=crop&auto=format", alt: "Red headphones dark background", label: "Cinematic Device — Mood Build", year: "2024" },
      { img: "https://images.unsplash.com/photo-1761005653827-9cd95fa1faee?w=600&h=800&fit=crop&auto=format", alt: "Red headphones on closed book", label: "Lifestyle Tech — Contextual Edit", year: "2024" },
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

function CategoryRow({ cat }: { cat: Category }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 md:px-12 py-6 group hover:bg-white/[0.02] transition-colors duration-200 text-left"
      >
        <div className="flex items-center gap-6 md:gap-12">
          <span className="font-mono-dm text-[10px] tracking-[0.2em] text-[#c8a96e] w-6">{cat.tag}</span>
          <span className="font-display text-2xl md:text-4xl font-700 group-hover:text-[#c8a96e] transition-colors duration-300">{cat.title}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono-dm text-[10px] tracking-widest text-white/30 hidden md:block">{cat.items.length} IMAGES</span>
          <div className={`w-7 h-7 rounded-full border border-white/20 flex items-center justify-center transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5.5 1v9M1 5.5h9"/>
            </svg>
          </div>
        </div>
      </button>

      {open && (
        <div className="px-6 md:px-12 pb-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-px bg-white/5">
            {cat.items.map((item, i) => (
              <div key={i} className="relative overflow-hidden group bg-[#0f0f0f]" style={{ aspectRatio: "3/4" }}>
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)" }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <p className="font-mono-dm text-[9px] text-[#c8a96e] tracking-widest mb-1">{item.year}</p>
                  <p className="font-display text-sm text-white leading-snug">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#080808] text-[#f0ede8]">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#080808]/90 backdrop-blur-sm">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
          <a href="#intro" className="font-display text-sm font-600 tracking-wide">
            Portfolio<span className="text-[#c8a96e]">.</span>
          </a>
          <div className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="font-mono-dm text-[10px] tracking-[0.2em] text-white/40 hover:text-[#c8a96e] transition-colors duration-200">
                {item.label.toUpperCase()}
              </a>
            ))}
          </div>
          <button className="md:hidden text-white/60 hover:text-white transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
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
              <a key={item.href} href={item.href} className="font-mono-dm text-xs tracking-widest text-white/50 hover:text-[#c8a96e] transition-colors" onClick={() => setMenuOpen(false)}>
                {item.label.toUpperCase()}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ── A: INTRO ── */}
      <section id="intro" className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-14">
        <div className="absolute inset-0">
          <img
            src={sandraPhoto}
            alt="Sandra — AI Image & Video Editor"
            className="w-full h-full object-cover opacity-60"
            style={{ objectPosition: "65% 50%" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #080808 10%, rgba(8,8,8,0.2) 35%, transparent 60%)" }} />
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
            <a href="#works" className="inline-flex items-center gap-3 border border-[#c8a96e]/40 hover:border-[#c8a96e] text-[#c8a96e] px-6 py-3 font-mono-dm text-[10px] tracking-[0.2em] transition-colors duration-300 self-start md:self-auto">
              VIEW WORK
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 6h8M6 2l4 4-4 4"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="absolute right-8 bottom-10 hidden md:flex flex-col items-center gap-3 text-white/20">
          <span className="font-mono-dm text-[9px] tracking-[0.3em] [writing-mode:vertical-rl]">SCROLL</span>
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 w-full h-4 bg-[#c8a96e] animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── B: WORKS ── */}
      <section id="works" className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 pt-20 pb-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-mono-dm text-[10px] tracking-[0.2em] text-[#c8a96e] mb-3">SECTION B</p>
              <h2 className="font-display text-4xl md:text-6xl font-700 leading-tight">Images I Worked</h2>
            </div>
            <p className="hidden md:block font-mono-dm text-[10px] tracking-widest text-white/25 text-right">TAP A CATEGORY<br />TO EXPAND</p>
          </div>
        </div>

        <div className="border-t border-white/10">
          {CATEGORIES.map((cat) => (
            <CategoryRow key={cat.id} cat={cat} />
          ))}
        </div>
      </section>

      {/* ── C: SOCIAL MEDIA ── */}
      <section id="social" className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="mb-14">
            <p className="font-mono-dm text-[10px] tracking-[0.2em] text-[#c8a96e] mb-3">SECTION C</p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h2 className="font-display text-4xl md:text-6xl font-700 leading-tight">
                Social Media<br /><em className="not-italic text-white/25">Collaborations</em>
              </h2>
              <p className="text-sm text-white/40 leading-relaxed max-w-xs">
                Influencers I've partnered with — delivering retouched and edited visuals for their sponsored content and campaigns.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-px bg-white/5">
            {INFLUENCERS.map((inf, i) => (
              <a
                key={i}
                href={inf.ig}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center p-6 bg-[#0f0f0f] hover:bg-[#141414] border border-transparent hover:border-[#c8a96e]/40 transition-all duration-300"
              >
                <div className="relative w-16 h-16 rounded-full overflow-hidden mb-4 ring-2 ring-transparent group-hover:ring-[#c8a96e] transition-all duration-300">
                  <img src={inf.avatar} alt={inf.handle} className="w-full h-full object-cover" />
                </div>
                <p className="font-display text-sm font-600 text-white mb-1">{inf.handle}</p>
                <p className="font-mono-dm text-[10px] text-[#c8a96e] tracking-widest mb-2">{inf.followers}</p>
                <p className="text-xs text-white/35">{inf.niche}</p>
                <div className="mt-4 flex items-center gap-1.5 text-[#c8a96e] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
                  </svg>
                  <span className="font-mono-dm text-[9px] tracking-widest">INSTAGRAM</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050505]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-600">Portfolio<span className="text-[#c8a96e]">.</span></p>
            <p className="font-mono-dm text-[10px] tracking-widest text-white/20 mt-1">SANDRA — AI IMAGE & VIDEO EDITOR</p>
          </div>
          <p className="font-mono-dm text-[10px] tracking-widest text-white/20">© {new Date().getFullYear()} — ALL RIGHTS RESERVED</p>
        </div>
      </footer>

    </div>
  )
}
