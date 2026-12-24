import { useState, useEffect, useCallback, useRef } from "react"
import sandraPhoto from "@/imports/WhatsApp_Image_2026-06-12_at_3.53.44_PM.jpeg"
import mahabharatCredits from "@/imports/mahabharat-season-2-credits.png"
import mahabharatPoster1 from "@/imports/mahabharat-poster-1.webp"
import mahabharatPoster2 from "@/imports/mahabharat-poster-2.webp"
import mahabharatPoster3 from "@/imports/mahabharat-poster-3.webp"
import mahabharatPoster4 from "@/imports/mahabharat-poster-4.webp"
import mahabharatPoster5 from "@/imports/mahabharat-poster-5.webp"
import kabirPhoto from "@/imports/image.png"
import noorPhoto from "@/imports/image-1.png"
import kavyaPhoto from "@/imports/image-2.png"
import radhikaPhoto from "@/imports/image-3.png"
import siaPhoto from "@/imports/image-4.png"
import antiNorms1 from "@/imports/Antinorms_June_00008.jpg"
import antiNorms2 from "@/imports/Antinorms_June_0009.jpg"
import antiNorms3 from "@/imports/Antinorms_June_0010.jpg"
import antiNorms4 from "@/imports/Antinorms_June_0018_d90abd13_2d.jpg"
import antiNorms5 from "@/imports/AntiNorms_June_0036.jpg"
import baggit1 from "@/imports/Baggit_genT_000013png.png"
import baggit2 from "@/imports/Baggit_genT_000014.png"
import baggit3 from "@/imports/Baggit_genT_000015.png"
import baggit4 from "@/imports/Baggit_genT_000017.png"
import baggit5 from "@/imports/baggit_2.png"
import mm1 from "@/imports/MM_Oct2025_FestiveDhamaka_1920_1080.png"
import mm2 from "@/imports/MM_Oct2025_JeansMen_1920.png"
import turtle1 from "@/imports/Turtle_Look1.png"
import turtle2 from "@/imports/TurtleJuly_Look7_RE_1.png"
import turtle3 from "@/imports/TurtleJuly_.png"
import bb1 from "@/imports/BB_006.png"
import bb2 from "@/imports/BB_011.png"
import bb3 from "@/imports/BB_017.png"

const NAV_ITEMS = [
  { label: "Intro", href: "#intro" },
  { label: "Mahabharat", href: "#mahabharat" },
  { label: "Works", href: "#works" },
  { label: "Social", href: "#social" },
]

interface WorkImage {
  src: string
  alt: string
  label: string
  brand: string
}

const WORK_IMAGES: WorkImage[] = [
  { src: antiNorms1, alt: "AntiNorms lip balm product shot", label: "Lip Balm Packshot", brand: "AntiNorms" },
  { src: antiNorms2, alt: "AntiNorms June campaign", label: "June Campaign", brand: "AntiNorms" },
  { src: antiNorms3, alt: "AntiNorms June editorial", label: "June Editorial", brand: "AntiNorms" },
  { src: antiNorms4, alt: "AntiNorms June retouched", label: "June Retouch", brand: "AntiNorms" },
  { src: antiNorms5, alt: "AntiNorms June hero", label: "June Hero", brand: "AntiNorms" },
  { src: baggit1, alt: "Baggit Gen-T campaign model with black bag", label: "Gen-T Campaign 01", brand: "Baggit" },
  { src: baggit2, alt: "Baggit Gen-T campaign model", label: "Gen-T Campaign 02", brand: "Baggit" },
  { src: baggit3, alt: "Baggit Gen-T editorial", label: "Gen-T Editorial", brand: "Baggit" },
  { src: baggit4, alt: "Baggit Gen-T product", label: "Gen-T Product", brand: "Baggit" },
  { src: baggit5, alt: "Baggit campaign", label: "Campaign Hero", brand: "Baggit" },
  { src: mm1, alt: "Myntra Festive Dhamaka campaign", label: "Festive Dhamaka", brand: "Myntra" },
  { src: mm2, alt: "Myntra Jeans Men campaign", label: "Jeans Men Campaign", brand: "Myntra" },
  { src: turtle1, alt: "Turtle Look 1 editorial", label: "Look 1 — Editorial", brand: "Turtle" },
  { src: turtle2, alt: "Turtle July Look 7 retouched", label: "Look 7 — Retouch", brand: "Turtle" },
  { src: turtle3, alt: "Turtle July campaign", label: "July Campaign", brand: "Turtle" },
  { src: bb1, alt: "BB campaign 006", label: "Campaign 006", brand: "BB" },
  { src: bb2, alt: "BB campaign 011", label: "Campaign 011", brand: "BB" },
  { src: bb3, alt: "BB campaign 017", label: "Campaign 017", brand: "BB" },
]

const INFLUENCERS = [
  { name: "Kabir Manja", handle: "@kabir.manja", role: "Image Editor", ig: "https://www.instagram.com/kabir.manja?igsh=c3hpa2d2dTgyaW9j", avatar: kabirPhoto },
  { name: "Noor Shah", handle: "@itsjustnoorshah", role: "Image Editor", ig: "https://www.instagram.com/itsjustnoorshah?igsh=MWYzdGJrMWh6bHE1Yw==", avatar: noorPhoto },
  { name: "Kavya Mehra", handle: "@therealkavyamehra", role: "Image Editor", ig: "https://www.instagram.com/therealkavyamehra?igsh=MXJjN2dsMDNtbzRnMA==", avatar: kavyaPhoto },
  { name: "Radhika Subramaniam", handle: "@indiawithradhika", role: "Image Editor", ig: "https://www.instagram.com/indiawithradhika?igsh=YmlpY25laHh0MnZ3", avatar: radhikaPhoto },
  { name: "Sia (AI Influencer)", handle: "@style.with.sia", role: "Video & Image Editor", ig: "https://www.instagram.com/style.with.sia?igsh=Z3hnY2xmZ3h3ZTA2", avatar: siaPhoto },
]


function Lightbox({ images, index, onClose, onPrev, onNext }: {
  images: WorkImage[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const img = images[index]

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onPrev()
      if (e.key === "ArrowRight") onNext()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [onClose, onPrev, onNext])

  // touch swipe
  const touchStart = { x: 0 }
  const handleTouchStart = (e: React.TouchEvent) => { touchStart.x = e.touches[0].clientX }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.x - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) diff > 0 ? onNext() : onPrev()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.95)" }}
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="absolute top-5 right-6 text-white/50 hover:text-white transition-colors z-10 font-mono-dm text-xs tracking-widest"
        onClick={onClose}
      >
        ESC ✕
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-6 font-mono-dm text-[10px] tracking-widest text-white/30">
        {index + 1} / {images.length}
      </div>

      {/* Prev */}
      <button
        className="absolute left-4 md:left-8 z-10 w-10 h-10 flex items-center justify-center border border-white/15 hover:border-[#c8a96e] text-white/50 hover:text-[#c8a96e] transition-all duration-200"
        onClick={(e) => { e.stopPropagation(); onPrev() }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 3L5 8l5 5"/>
        </svg>
      </button>

      {/* Image */}
      <div
        className="relative max-h-[85vh] max-w-[80vw] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          key={index}
          src={img.src}
          alt={img.alt}
          className="max-h-[85vh] max-w-[80vw] object-contain"
          style={{ animation: "fadeIn 0.25s ease" }}
        />
        <div className="absolute bottom-0 left-0 right-0 px-4 py-3" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>
          <p className="font-mono-dm text-[9px] tracking-widest text-[#c8a96e]">{img.brand}</p>
          <p className="font-display text-sm text-white">{img.label}</p>
        </div>
      </div>

      {/* Next */}
      <button
        className="absolute right-4 md:right-8 z-10 w-10 h-10 flex items-center justify-center border border-white/15 hover:border-[#c8a96e] text-white/50 hover:text-[#c8a96e] transition-all duration-200"
        onClick={(e) => { e.stopPropagation(); onNext() }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 3l5 5-5 5"/>
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${i === index ? "bg-[#c8a96e] w-4" : "bg-white/25"}`} />
        ))}
      </div>
    </div>
  )
}

const MAHABHARAT_POSTERS = [
  { src: mahabharatPoster1, alt: "Landscape poster with three characters against a fiery palace backdrop." },
  { src: mahabharatPoster2, alt: "Square ensemble poster with a chariot below the title." },
  { src: mahabharatPoster3, alt: "Square Season 2 campaign poster." },
  { src: mahabharatPoster4, alt: "Square poster featuring a royal wedding beneath flower garlands." },
  { src: mahabharatPoster5, alt: "Landscape Season 2 campaign poster." },
]

function MahabharatPosterGallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState<number | null>(null)
  const [imageFailed, setImageFailed] = useState(false)
  const poster = index === null ? null : MAHABHARAT_POSTERS[index]
  const controlClass = "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border border-accent/50 px-3 py-2 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"

  function browse(direction: number) {
    setImageFailed(false)
    setIndex(current => current === null ? null : (current + direction + MAHABHARAT_POSTERS.length) % MAHABHARAT_POSTERS.length)
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-controls="mahabharat-poster-gallery"
        className={controlClass}
        onClick={() => {
          setImageFailed(false)
          setIndex(0)
          dialog.current?.showModal()
        }}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="15" height="15" rx="2" />
          <path d="m3 14 4-4 4 4 2-2 5 5m3-10v12a2 2 0 0 1-2 2H7" />
          <circle cx="13" cy="8" r="1" />
        </svg>
        View posters
      </button>
      <dialog
        ref={dialog}
        id="mahabharat-poster-gallery"
        aria-labelledby="mahabharat-poster-heading"
        className="fixed inset-0 m-auto h-[calc(100dvh-2rem)] max-h-none w-[calc(100%-2rem)] max-w-6xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 overscroll-contain border border-accent/30 bg-[#0d0b09] p-3 text-foreground backdrop:bg-black/85 open:grid sm:p-5"
        onClose={() => {
          setIndex(null)
          trigger.current?.focus()
        }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault()
            browse(event.key === "ArrowLeft" ? -1 : 1)
          }
        }}
      >
        <header className="flex items-center justify-between gap-3">
          <h3 id="mahabharat-poster-heading" className="font-display text-lg leading-tight font-bold sm:text-2xl">Mahabharat · Season 2 posters</h3>
          <button type="button" className={controlClass} onClick={() => dialog.current?.close()}>Close</button>
        </header>
        <div
          className="grid min-h-0 min-w-0 grid-cols-1 grid-rows-1 place-items-center overflow-hidden bg-[#080808]"
          onTouchStart={event => {
            const touch = event.touches[0]
            swipeStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
          }}
          onTouchCancel={() => { swipeStart.current = null }}
          onTouchEnd={event => {
            const start = swipeStart.current
            swipeStart.current = null
            if (!start) return
            const touch = event.changedTouches[0]
            const dx = touch.clientX - start.x
            const dy = touch.clientY - start.y
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) browse(dx < 0 ? 1 : -1)
          }}
        >
          {poster && (imageFailed ? (
            <p className="p-4 text-center text-sm text-[#d5cbbb]">This poster couldn’t be loaded. Try another poster.</p>
          ) : (
            <img key={poster.src} src={poster.src} alt={poster.alt} decoding="async" onError={() => setImageFailed(true)} className="h-full min-h-0 w-full min-w-0 object-contain" />
          ))}
        </div>
        <footer className="flex items-center justify-between gap-2">
          <button type="button" className={controlClass} aria-label="Previous poster" onClick={() => browse(-1)}>
            <span aria-hidden="true">←</span> Previous
          </button>
          <p aria-live="polite" className="shrink-0 font-mono-dm text-sm text-[#d5cbbb]">{index === null ? "" : `${index + 1} / ${MAHABHARAT_POSTERS.length}`}</p>
          <button type="button" className={controlClass} aria-label="Next poster" onClick={() => browse(1)}>
            Next <span aria-hidden="true">→</span>
          </button>
        </footer>
      </dialog>
    </>
  )
}

function MahabharatSection() {
  const [creditsUnavailable, setCreditsUnavailable] = useState(false)

  return (
    <section id="mahabharat" aria-labelledby="mahabharat-title" className="scroll-mt-14 border-t border-white/10 bg-[#0d0b09]">
      <div className="mx-auto grid max-w-screen-xl gap-10 px-6 py-20 md:px-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-14 lg:py-28">
        <div>
          <p className="mb-5 font-mono-dm text-sm tracking-[0.18em] text-accent uppercase">Featured series</p>
          <h2 id="mahabharat-title" className="font-display text-[clamp(2rem,7vw,3.5rem)] leading-tight font-bold">
            Mahabharat:
            <span className="block text-accent">Ek Dharmayudh</span>
          </h2>
          <p className="mt-5 font-mono-dm text-sm leading-relaxed text-[#d5cbbb]">2025 premiere · 2 seasons · JioHotstar India</p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#d5cbbb]">
            An AI-based mythological series streaming on JioHotstar in India. Both seasons are available, with Season 2 now streaming.
          </p>
          <div className="mt-7 border-l-2 border-accent pl-4">
            <p className="font-mono-dm text-sm tracking-[0.14em] text-accent uppercase">My role</p>
            <p className="mt-1 text-base font-semibold">AI Photoshop Editor &amp; Poster Designer</p>
          </div>
          <a
            href="https://www.hotstar.com/in/shows/mahabharat-ek-dharmayudh/1271499005"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-11 items-center gap-2 border border-accent/50 px-4 py-2 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
              <path d="m10 8 6 4-6 4z" fill="currentColor" />
            </svg>
            Watch on JioHotstar <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <figure className="min-w-0 border border-accent/30 bg-[#15110d]">
          {creditsUnavailable ? (
            <div className="grid aspect-video place-items-center px-6 text-center text-sm text-[#d5cbbb]">
              The Season 2 credits image is unavailable.
            </div>
          ) : (
            <img
              src={mahabharatCredits}
              alt="Mahabharat: Ek Dharmayudh Season 2 end credits, with Sandra Sabu highlighted under AI Photoshop Editors."
              width={2720}
              height={1532}
              loading="lazy"
              decoding="async"
              onError={() => setCreditsUnavailable(true)}
              className="block h-auto w-full"
            />
          )}
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2">
            <span className="font-mono-dm text-sm text-[#d5cbbb]">Season 2 · On-screen credits</span>
            <MahabharatPosterGallery />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function WorksSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const openAt = (i: number) => setLightboxIndex(i)
  const close = useCallback(() => setLightboxIndex(null), [])
  const prev = useCallback(() => setLightboxIndex(i => i !== null ? (i - 1 + WORK_IMAGES.length) % WORK_IMAGES.length : null), [])
  const next = useCallback(() => setLightboxIndex(i => i !== null ? (i + 1) % WORK_IMAGES.length : null), [])

  return (
    <section id="works" className="border-t border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 pt-20 pb-10">
        <h2 className="font-display text-4xl md:text-6xl font-700 leading-tight mb-12">
          Pixels I've<br /><em className="not-italic text-[#c8a96e]">Brought to Life</em>
        </h2>
      </div>

      {/* All images — 5 per row */}
      <div className="grid grid-cols-5 gap-px bg-white/5">
        {WORK_IMAGES.map((img, i) => (
          <button
            key={i}
            onClick={() => openAt(i)}
            className="relative overflow-hidden group bg-[#0f0f0f] cursor-zoom-in"
            style={{ aspectRatio: "3/4" }}
          >
            <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox images={WORK_IMAGES} index={lightboxIndex} onClose={close} onPrev={prev} onNext={next} />
      )}
    </section>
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
              <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center font-mono-dm text-sm tracking-[0.14em] text-[#d5cbbb] transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                {item.label.toUpperCase()}
              </a>
            ))}
          </div>
          <button className="inline-flex size-11 items-center justify-center text-[#d5cbbb] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-accent md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <div className="flex flex-col gap-1.5">
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
        {menuOpen && (
          <div className="flex flex-col border-t border-white/5 bg-[#0a0a0a] px-6 py-3 md:hidden">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center font-mono-dm text-sm tracking-widest text-[#d5cbbb] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent" onClick={() => setMenuOpen(false)}>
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
            className="w-full h-full object-cover anim-hero-img"
            style={{ objectPosition: "65% 50%" }}
          />
          <div className="absolute inset-0 anim-fade-overlay" style={{ background: "linear-gradient(to top, #080808 10%, rgba(8,8,8,0.2) 35%, transparent 60%)" }} />
        </div>

        <div className="relative max-w-screen-xl mx-auto px-6 md:px-12 pb-20 md:pb-28 w-full">
          <p className="anim-tag font-mono-dm text-[10px] tracking-[0.3em] text-[#c8a96e] mb-6">CREATIVE MEDIA EDITOR — BRAND &amp; MARKETING</p>
          <h1 className="anim-heading font-display text-6xl md:text-8xl lg:text-[110px] font-900 leading-[0.92] tracking-tight mb-8 max-w-4xl">
            Hi, I am<br />
            <em className="not-italic text-[#c8a96e]">Sandra</em>
          </h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-5">
              <p className="anim-body text-white/60 text-sm leading-relaxed max-w-sm">
                I am an AI image and video editor — specialising in brand visuals, creative retouching, and content production across fashion, lifestyle, retail, and beyond.
              </p>
              <div className="anim-body" style={{ animationDelay: "1.25s", opacity: 0 }}>
                <div className="inline-flex items-start gap-3 border border-[#c8a96e]/25 bg-[#c8a96e]/5 px-4 py-3 max-w-sm">
                  <span className="text-[#c8a96e] mt-0.5 shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                    </svg>
                  </span>
                  <div>
                    <p className="font-mono-dm text-[9px] tracking-[0.2em] text-[#c8a96e] mb-1">FEATURED PROJECT</p>
                    <a
                      href="https://www.imdb.com/title/tt37959966/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center py-1 text-sm font-medium leading-snug text-accent underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>Chiranjeevi Hanuman: The Eternal <span aria-hidden="true">↗</span></span>
                      <span className="sr-only"> (IMDb, opens in a new tab)</span>
                    </a>
                    <p className="text-white/40 text-[11px] leading-relaxed">India's first fully generative AI-created feature film, bringing the mythological legend of Lord Hanuman to life.</p>
                  </div>
                </div>
              </div>
            </div>
            <a href="#works" className="anim-cta inline-flex items-center gap-3 border border-[#c8a96e]/40 hover:border-[#c8a96e] text-[#c8a96e] px-6 py-3 font-mono-dm text-[10px] tracking-[0.2em] transition-colors duration-300 self-start md:self-auto">
              VIEW WORK
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 6h8M6 2l4 4-4 4"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="anim-scroll absolute right-8 bottom-10 hidden md:flex flex-col items-center gap-3 text-white/20">
          <span className="font-mono-dm text-[9px] tracking-[0.3em] [writing-mode:vertical-rl]">SCROLL</span>
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
            <div className="anim-scroll-dot absolute top-0 w-full h-4 bg-[#c8a96e]" />
          </div>
        </div>
      </section>

      <MahabharatSection />

      {/* ── B: WORKS ── */}
      <WorksSection />

      {/* ── C: SOCIAL MEDIA ── */}
      <section id="social" className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="mb-14">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h2 className="font-display text-4xl md:text-6xl font-700 leading-tight">
                Behind Every<br /><em className="not-italic text-[#c8a96e]">Great Feed</em>
              </h2>
              <p className="text-sm text-white/40 leading-relaxed max-w-xs">
                Instagram creators whose content I edited — handling image retouching, video editing, and visual production for their profiles.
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
                  <img src={inf.avatar} alt={inf.name} className="w-full h-full object-cover" />
                </div>
                <p className="font-display text-sm font-600 text-white mb-1">{inf.name}</p>
                <p className="font-mono-dm text-[10px] text-[#c8a96e] tracking-widest mb-2">{inf.handle}</p>
                <p className="text-xs text-white/35">{inf.role}</p>
                <div className="mt-4 flex items-center gap-1.5 text-[#c8a96e] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
                  </svg>
                  <span className="font-mono-dm text-[9px] tracking-widest">VIEW PROFILE</span>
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
