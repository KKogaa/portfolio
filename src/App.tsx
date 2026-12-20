import { useState, useEffect, useRef, type ReactNode } from 'react'
import {
  translations,
  type Lang,
  type Section,
  type Project,
  skills,
  projects,
  certificates,
  languages,
  profile,
  photo,
  navItems,
} from './data'
import { downloadCv } from './cv-pdf'

function getBrowserLang(): Lang {
  const lang = navigator.language.slice(0, 2).toLowerCase()
  return lang === 'es' ? 'es' : 'en'
}

/** Fades a block in the first time it scrolls into view, then stops observing. */
function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/** Highlights the nav item whose section occupies the middle band of the viewport. */
function useScrollSpy(ids: readonly Section[]): Section {
  const [active, setActive] = useState<Section>(ids[0])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive(hit.target.id as Section)
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])

  return active
}

/** Numbered eyebrow plus title: gives each section a clear, scannable start. */
function SectionHeader({ index, title, intro }: { index: number; title: string; intro?: string }) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <p className="eyebrow mb-3" aria-hidden>
        {String(index).padStart(2, '0')}
      </p>
      <h2 className="headline text-[clamp(1.75rem,4vw,2.5rem)]">{title}</h2>
      {intro && <p className="text-muted mt-3 max-w-xl">{intro}</p>}
    </Reveal>
  )
}

function Chips({ items, label, className = '' }: { items: readonly string[]; label: string; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="px-2.5 py-1 rounded-md font-mono text-[11.5px] leading-none text-muted bg-raised border border-hairline"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function ExternalLink({ href, children, label }: { href: string; children: ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm text-accent hover:text-ink transition-colors"
    >
      {children}
      <span className="sr-only"> — {label}</span>
      <span aria-hidden>↗</span>
    </a>
  )
}

function ProjectCard({ project: p, lang, featured }: { project: Project; lang: Lang; featured: boolean }) {
  const t = translations[lang].projects
  const img = p.image
  return (
    <article
      className={`group h-full flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface transition-colors hover:border-hairline-strong ${
        featured ? 'md:flex-row' : ''
      }`}
    >
      <figure
        className={`relative m-0 overflow-hidden border-hairline bg-raised ${
          featured ? 'border-b md:border-b-0 md:border-r md:w-[58%] md:shrink-0 md:min-h-[340px]' : 'border-b'
        }`}
      >
        <img
          src={img.src}
          srcSet={img.srcSet}
          sizes={featured ? '(min-width: 768px) 600px, 100vw' : '(min-width: 768px) 500px, 100vw'}
          width={img.width}
          height={img.height}
          alt={img.alt[lang]}
          loading="lazy"
          decoding="async"
          className={`block w-full object-cover object-[left_top] transition-transform duration-700 group-hover:scale-[1.02] ${
            featured ? 'aspect-[16/9] md:aspect-auto md:absolute md:inset-0 md:h-full' : 'aspect-[16/9]'
          }`}
        />
        <figcaption className="eyebrow absolute top-3 right-3 px-2 py-1 rounded-md bg-bg/80 backdrop-blur text-[10.5px]">
          {img.kind === 'screenshot' ? t.screenshot : t.diagram}
        </figcaption>
      </figure>

      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? 'md:p-8 md:justify-center' : ''}`}>
        <h3 className={`headline mb-2 ${featured ? 'text-2xl' : 'text-lg'}`}>{p.name}</h3>
        <p className="text-muted text-[15px] leading-relaxed mb-5">{p.desc[lang]}</p>
        <Chips items={p.tech} label={translations[lang].resume.tech} className="mb-6" />
        <div className="mt-auto flex gap-5">
          <ExternalLink href={`https://${p.repo}`} label={p.name}>
            {t.code}
          </ExternalLink>
          {p.live && (
            <ExternalLink href={p.live} label={p.name}>
              {t.live}
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  )
}

function App() {
  const [lang, setLang] = useState<Lang>(getBrowserLang)
  const [menuOpen, setMenuOpen] = useState(false)
  const [downloading, setDownloading] = useState<Lang | null>(null)
  const active = useScrollSpy(navItems)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const t = translations[lang]
  const jobs = [t.experience.bcp, t.experience.ntt, t.experience.bitel, t.experience.tiendada, t.experience.pucp]
  const otherLang: Lang = lang === 'en' ? 'es' : 'en'

  const go = (s: Section) => {
    setMenuOpen(false)
    document.getElementById(s)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleDownload = async (target: Lang) => {
    setDownloading(target)
    try {
      await downloadCv(target)
    } finally {
      setDownloading(null)
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-white text-sm"
      >
        {t.a11y.skip}
      </a>

      {/* ---- Nav ---- */}
      <nav
        aria-label={t.a11y.mainNav}
        className="fixed top-0 inset-x-0 z-50 h-14 bg-bg/75 backdrop-blur-xl border-b border-hairline"
      >
        <div className="mx-auto max-w-5xl h-full px-5 flex items-center justify-between">
          <button onClick={() => go('home')} className="text-sm font-semibold tracking-tight">
            Andrés Koga
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navItems
              .filter((s) => s !== 'home')
              .map((s) => (
                <button
                  key={s}
                  onClick={() => go(s)}
                  aria-current={active === s ? 'true' : undefined}
                  className={`px-3 py-1.5 rounded-full text-[13px] transition-colors ${
                    active === s ? 'text-ink bg-raised' : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.nav[s]}
                </button>
              ))}
            <button
              onClick={() => setLang(otherLang)}
              aria-label={t.a11y.switchLang}
              lang={otherLang}
              className="ml-3 font-mono text-[11px] text-muted hover:text-ink transition-colors border border-hairline-strong rounded-md px-2 py-1"
            >
              {otherLang.toUpperCase()}
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-muted hover:text-ink p-2 -mr-2"
            aria-label={t.a11y.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="md:hidden bg-bg/95 backdrop-blur-xl border-b border-hairline">
            <div className="flex flex-col px-5 py-2">
              {navItems.map((s) => (
                <button
                  key={s}
                  onClick={() => go(s)}
                  aria-current={active === s ? 'true' : undefined}
                  className={`py-3.5 text-left text-[15px] border-b border-hairline ${active === s ? 'text-ink' : 'text-muted'}`}
                >
                  {t.nav[s]}
                </button>
              ))}
              <button onClick={() => setLang(otherLang)} lang={otherLang} className="py-3.5 text-left text-[15px] text-accent">
                {lang === 'en' ? 'Español' : 'English'}
              </button>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* ---- Hero (rendered eagerly: it holds the LCP text) ---- */}
        <section id="home" className="hero-glow relative pt-32 pb-20 sm:pt-44 sm:pb-28 px-5">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col-reverse gap-8 mb-16 sm:mb-20 md:flex-row md:items-center md:justify-between md:gap-12">
              <div className="min-w-0">
                <p className="eyebrow mb-6 flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" aria-hidden />
                  {t.hero.eyebrow}
                </p>
                <h1 className="display text-[clamp(3rem,10vw,6.5rem)] mb-6">Andrés Koga</h1>
                <p className="headline text-[clamp(1.375rem,3.2vw,2rem)] text-ink/90 max-w-2xl mb-5">{t.hero.role}</p>
                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl mb-10">{t.hero.intro}</p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleDownload(lang)}
                    disabled={downloading !== null}
                    aria-busy={downloading === lang}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent text-white text-sm font-medium hover:brightness-110 transition disabled:opacity-60 disabled:cursor-wait"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" />
                    </svg>
                    {t.hero.cv}
                  </button>
                  <button
                    onClick={() => go('contact')}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-hairline-strong text-sm font-medium hover:bg-raised transition"
                  >
                    {t.hero.contact}
                  </button>
                </div>
              </div>

              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes="(min-width: 1024px) 256px, (min-width: 768px) 208px, 96px"
                width={480}
                height={480}
                alt={photo.alt[lang]}
                decoding="async"
                className="w-24 h-24 md:w-52 md:h-52 lg:w-64 lg:h-64 shrink-0 rounded-full object-cover ring-1 ring-hairline-strong ring-offset-4 ring-offset-bg"
              />
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-hairline bg-hairline">
              {t.hero.facts.map((f) => (
                <div
                  key={f.label}
                  className="bg-bg/90 px-5 py-4 sm:py-5 flex flex-row-reverse justify-end items-baseline gap-4 sm:flex-col-reverse sm:items-start sm:gap-2"
                >
                  <dt className="text-muted text-sm leading-snug">{f.label}</dt>
                  <dd className="display text-3xl sm:text-4xl tabular-nums shrink-0 w-12 sm:w-auto">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---- Experience ---- */}
        <section id="experience" className="py-20 sm:py-28 px-5 border-t border-hairline">
          <div className="mx-auto max-w-5xl">
            <SectionHeader index={1} title={t.experience.title} />
            <ol className="divide-y divide-hairline border-y border-hairline">
              {jobs.map((job) => (
                <li key={job.company}>
                  <Reveal>
                    <article className="grid md:grid-cols-[200px_1fr] gap-x-10 gap-y-3 py-8 sm:py-10">
                      <div>
                        <p className="font-mono text-xs text-muted tabular-nums">{job.period}</p>
                        <p className="text-xs text-muted mt-1 hidden md:block">{job.location}</p>
                      </div>
                      <div>
                        <h3 className="headline text-lg sm:text-xl">{job.company}</h3>
                        <p className="text-accent text-sm mt-1 mb-4">{job.role}</p>
                        <ul className="space-y-2 mb-5">
                          {job.highlights.map((h) => (
                            <li key={h} className="text-muted text-[15px] leading-relaxed pl-4 relative">
                              <span className="absolute left-0 top-[0.7em] w-1 h-1 rounded-full bg-muted/60" aria-hidden />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <Chips items={job.tech} label={t.resume.tech} />
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---- Side projects ---- */}
        <section id="projects" className="py-20 sm:py-28 px-5 border-t border-hairline">
          <div className="mx-auto max-w-5xl">
            <SectionHeader index={2} title={t.projects.title} intro={t.projects.intro} />
            <div className="grid md:grid-cols-2 gap-5">
              {projects.map((p, i) => {
                // The first card is wide; so is a last card that would otherwise sit alone in its row.
                const wide = i === 0 || (i === projects.length - 1 && (projects.length - 1) % 2 === 1)
                return (
                  <Reveal key={p.name} delay={wide ? 0 : ((i - 1) % 2) * 80} className={wide ? 'md:col-span-2' : 'h-full'}>
                    <ProjectCard project={p} lang={lang} featured={wide} />
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* ---- Skills ---- */}
        <section id="skills" className="py-20 sm:py-28 px-5 border-t border-hairline">
          <div className="mx-auto max-w-5xl">
            <SectionHeader index={3} title={t.skills.title} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-hairline bg-hairline">
              {skills.map((group) => (
                <div key={group.category.en} className="bg-bg p-5 sm:p-6">
                  <h3 className="eyebrow mb-4">{group.category[lang]}</h3>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label={group.category[lang]}>
                    {group.items.map((item) => (
                      <li key={item} className="text-[15px]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Education, languages, certifications ---- */}
        <section id="education" className="py-20 sm:py-28 px-5 border-t border-hairline">
          <div className="mx-auto max-w-5xl">
            <SectionHeader index={4} title={t.education.title} />
            <div className="grid md:grid-cols-2 gap-5">
              <Reveal className="h-full">
                <div className="h-full rounded-2xl border border-hairline bg-surface p-6 sm:p-7">
                  <p className="font-mono text-xs text-muted tabular-nums mb-3">{t.education.pucp.period}</p>
                  <h3 className="headline text-lg sm:text-xl mb-1">{t.education.pucp.name}</h3>
                  <p className="text-accent text-sm mb-4">{t.education.pucp.degree}</p>
                  <p className="text-muted text-[15px] leading-relaxed">{t.education.pucp.desc}</p>
                </div>
              </Reveal>
              <Reveal delay={80} className="h-full">
                <div className="h-full rounded-2xl border border-hairline bg-surface p-6 sm:p-7">
                  <h3 className="eyebrow mb-3">{t.resume.languages}</h3>
                  <p className="text-[15px] mb-7">{languages[lang]}</p>
                  <h3 className="eyebrow mb-3">{t.education.certsTitle}</h3>
                  <ul className="space-y-2.5">
                    {certificates.map((c) => (
                      <li key={c.en} className="text-[15px] leading-snug pl-4 relative">
                        <span className="absolute left-0 top-[0.55em] w-1 h-1 rounded-full bg-accent" aria-hidden />
                        {c[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---- Contact + CV ---- */}
        <section id="contact" className="py-20 sm:py-28 px-5 border-t border-hairline">
          <div className="mx-auto max-w-5xl">
            <SectionHeader index={5} title={t.contact.title} />
            <Reveal>
              <div className="rounded-3xl border border-hairline bg-surface p-6 sm:p-10">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex flex-wrap items-baseline gap-x-3 headline text-[clamp(1.25rem,4.2vw,2.25rem)] break-all hover:text-accent transition-colors"
                >
                  {profile.email}
                  <span className="text-muted group-hover:text-accent transition-colors" aria-hidden>
                    →
                  </span>
                  <span className="sr-only">{t.contact.email}</span>
                </a>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { href: `https://${profile.linkedin}`, label: 'LinkedIn' },
                    { href: `https://${profile.github}`, label: 'GitHub' },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-hairline-strong text-sm hover:bg-raised transition"
                    >
                      {link.label}
                      <span className="text-muted" aria-hidden>
                        ↗
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-hairline flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="sm:mr-auto">
                    <h3 className="text-sm font-semibold">{t.cv.title}</h3>
                    <p className="text-muted text-sm">{t.cv.note}</p>
                  </div>
                  <div className="flex gap-3">
                    {(['en', 'es'] as const).map((target) => (
                      <button
                        key={target}
                        onClick={() => handleDownload(target)}
                        disabled={downloading !== null}
                        aria-busy={downloading === target}
                        className="flex-1 sm:flex-none px-5 py-2.5 rounded-full border border-hairline-strong text-sm hover:bg-raised transition disabled:opacity-50 disabled:cursor-wait"
                      >
                        {downloading === target ? '···' : t.cv[target]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-hairline py-10 px-5">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row gap-2 justify-between text-muted text-xs">
          <p>© {new Date().getFullYear()} Andrés Koga</p>
          <p>{t.footer}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
