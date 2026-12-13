import { useEffect, useState, type FormEvent } from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { LangProvider, useLang, type Lang } from './i18n'
import { projects, type Project, type Tag } from './data/projects'
import './App.css'

const TAGS: Tag[] = ['AI', 'Backend', 'Frontend']

type Theme = 'light' | 'dark'

/** Motyw ustawia skrypt w index.html; tutaj tylko odczyt i zmiana. Wybór zapisuje się w localStorage. */
function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const setTheme = (next: Theme) => {
    setThemeState(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('portfolio.theme', next)
    } catch {
      // bez zapisu motyw wróci do ustawienia systemu po odświeżeniu
    }
  }
  return { theme, setTheme }
}

/** Przełącznik jasny | ciemny: ikona pokazuje motyw, na który przełączy kliknięcie. */
function ThemeSwitch() {
  const { t } = useLang()
  const { theme, setTheme } = useTheme()
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'light' ? t.theme.toLight : t.theme.toDark
  return (
    <button className="theme" onClick={() => setTheme(next)} aria-label={label} title={label}>
      {next === 'light' ? (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  )
}

/** Przełącznik PL | EN: cały segmentowany element jest jednym przyciskiem,
 *  kliknięcie w dowolnym miejscu przełącza język, aktywny segment jest podświetlony. */
function LangSwitch() {
  const { lang, setLang } = useLang()
  const next: Lang = lang === 'pl' ? 'en' : 'pl'
  const label = next === 'en' ? 'Switch to English' : 'Przełącz na polski'
  return (
    <button className="lang" onClick={() => setLang(next)} aria-label={label} title={label}>
      <span className={lang === 'pl' ? 'on' : ''}>PL</span>
      <span className={lang === 'en' ? 'on' : ''}>EN</span>
    </button>
  )
}

function Header() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`top-bar ${scrolled ? 'scrolled' : ''}`}>
      <div className="top">
        <nav aria-label="Główna">
          <a href="#projekty">{t.nav.projects}</a>
          <a href="#doswiadczenie">{t.nav.experience}</a>
          <a href="#stack">{t.nav.stack}</a>
          <a href="#kontakt">{t.nav.contact}</a>
        </nav>
        <div className="top-tools">
          <ThemeSwitch />
          <LangSwitch />
        </div>
      </div>
    </header>
  )
}

function RuntimeCard() {
  const { t } = useLang()
  return (
    <aside className="runtime" aria-label={t.runtime.title}>
      <div className="runtime-head">
        <span className="runtime-dot" aria-hidden />
        <span>{t.runtime.title}</span>
      </div>
      <dl>
        {t.runtime.rows.map((r) => (
          <div key={r.key}>
            <dt>{r.key}</dt>
            <dd className={r.accent ? 'accent' : ''}>{r.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

/** Cztery główne aplikacje ZINX pokazane pod hero (kolejność jak w tabeli). */
const HERO_APPS = ['zim', 'cthx', 'pfmx', 'einpx'] as const

function Hero() {
  const { t } = useLang()
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-main">
          <p className="status">
            <span className="dot" aria-hidden /> {t.hero.status}
          </p>
          <h1>{t.hero.name}</h1>
          <p className="role">{t.hero.role}</p>
          <p className="hero-stack">
            {t.hero.stack.split(' · ').map((x, i) => (
              <span key={x}>
                {i > 0 && <span className="sep"> · </span>}
                {x}
              </span>
            ))}
          </p>
          <div className="actions">
            <a className="btn primary" href="#projekty">
              {t.projects.title}
            </a>
            <a className="btn" href="/cv/CV-Karol-Idzkowski-PL.pdf" download>
              {t.hero.cvPl}
            </a>
            <a className="btn" href="/cv/CV-Karol-Idzkowski-EN.pdf" download>
              {t.hero.cvEn}
            </a>
            <a className="btn" href="https://github.com/Keryyyl" target="_blank" rel="noreferrer">
              {t.hero.github}
            </a>
          </div>
        </div>
        <RuntimeCard />
      </div>
      <figure className="hero-shot">
        <div className="hero-shot-bar" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <div className="hero-shot-grid">
          {HERO_APPS.map((id) => {
            const title = projects.find((p) => p.id === id)?.title ?? id
            return (
              <div className="hero-shot-cell" key={id}>
                <img src={`/previews/${id}.png`} alt={`Podgląd ${title} (dane przykładowe)`} width={1600} height={1063} />
                <span className="hero-shot-label">{title}</span>
              </div>
            )
          })}
        </div>
      </figure>
    </section>
  )
}

function ZinxDiagram() {
  const { t } = useLang()
  const sources = ['ZIM', 'PFMX', 'CTHX']
  return (
    <figure className="diagram" aria-label={t.zinx.title}>
      <div className="node voice">
        <strong>Klaudiusz</strong>
        <span>{t.zinx.voice}</span>
      </div>
      <div className="arrows" aria-hidden>
        <span>{t.zinx.reads}</span>
        <span>{t.zinx.reads}</span>
        <span>{t.zinx.reads}</span>
      </div>
      <div className="row">
        {sources.map((s) => (
          <div className="node" key={s}>
            <strong>{s}</strong>
            <span>{t.zinx.db}</span>
          </div>
        ))}
      </div>
      <div className="arrows up" aria-hidden>
        <span>{t.zinx.reads}</span>
      </div>
      <div className="node dash">
        <strong>EINPX</strong>
        <span>{t.zinx.dash}</span>
      </div>
      <figcaption>{t.zinx.caption}</figcaption>
    </figure>
  )
}

/** Ikona modułu: public/icons/<id>.png, a bez pliku prosty znak SVG. */
function ModuleIcon({ id, title }: { id: string; title: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="mod-icon" aria-hidden>
      {!failed ? (
        <img src={`/icons/${id}.png`} alt="" width={32} height={32} onError={() => setFailed(true)} />
      ) : (
        <svg viewBox="0 0 32 32" width="32" height="32">
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#111114" stroke="rgba(255,255,255,0.08)" />
          <circle cx="16" cy="16" r="4" fill="#2dd4bf" />
          <title>{title}</title>
        </svg>
      )}
    </span>
  )
}

/** Modal z podglądem: Escape i kliknięcie w tło zamykają. */
function PreviewModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const { lang, t } = useLang()
  const text = p.text[lang]
  const [missing, setMissing] = useState(false)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <ModuleIcon id={p.id} title={p.title} />
          <div className="modal-title">
            <strong>{p.title}</strong>
            <div className="stack-line">{p.stack.join(' · ')}</div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label={t.preview.close}>
            ×
          </button>
        </div>
        <div className="shot">
          {!missing ? (
            <img src={`/previews/${p.id}.png`} alt={`${p.title}`} onError={() => setMissing(true)} />
          ) : (
            <div className="shot-placeholder">
              <strong>{p.title}</strong>
              <span>{t.preview.drop(p.id)}</span>
            </div>
          )}
        </div>
        {p.sample && <p className="shot-sample">{t.preview.sample}</p>}
        <ul>
          {text.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Miniatura podglądu w wierszu; bez pliku po prostu znika (bez zepsutej ikony). */
function PreviewThumb({ id, sample = false }: { id: string; sample?: boolean }) {
  const { t } = useLang()
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <span className="pj-thumb-wrap">
      <img
        className="pj-thumb"
        src={`/previews/${id}.png`}
        alt=""
        width={96}
        height={60}
        loading="lazy"
        onError={() => setFailed(true)}
      />
      {sample && <span className="pj-thumb-tag">{t.preview.sample}</span>}
    </span>
  )
}

/** Jeden projekt jako podłużny wiersz: po kliknięciu rozwija szczegóły. */
function ProjectRow({ p, featured = false }: { p: Project; featured?: boolean }) {
  const { lang, t } = useLang()
  const text = p.text[lang]
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState(false)
  const bodyId = `pj-${p.id}`
  return (
    <article className={`pj ${featured ? 'featured' : ''} ${open ? 'open' : ''}`}>
      <button type="button" className="pj-head" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen(!open)}>
        <ModuleIcon id={p.id} title={p.title} />
        {p.preview !== false && <PreviewThumb id={p.id} sample={p.sample} />}
        <span className="pj-main">
          {featured && <span className="pj-eyebrow">{t.projects.featuredLabel}</span>}
          <strong>{p.title}</strong>
          <span className="pj-summary">{text.summary}</span>
        </span>
        <span className="pj-tags">
          {p.tags.map((x) => (
            <span key={x} className={`tags-chip ${x === 'AI' ? 'tag-ai' : ''}`}>
              {x}
            </span>
          ))}
        </span>
        <span className="pj-chevron" aria-hidden>⌄</span>
      </button>
      <div id={bodyId} className="pj-body" hidden={!open}>
        <p>{text.summary}</p>
        <ul>
          {text.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        {p.diagram && <ZinxDiagram />}
        <div className="stack-line">{p.stack.join(' · ')}</div>
        <div className="pj-actions">
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer">
              {t.projects.open} →
            </a>
          )}
          {p.preview !== false && (
            <button className="ghost" onClick={() => setPreview(true)}>
              <span aria-hidden>◫</span> {t.preview.button}
            </button>
          )}
        </div>
        {preview && <PreviewModal p={p} onClose={() => setPreview(false)} />}
      </div>
    </article>
  )
}

function Projects() {
  const { t } = useLang()
  const [tag, setTag] = useState<Tag | 'all'>('all')
  const featured = projects.filter((p) => p.featured)
  const core = projects.filter((p) => p.group === 'core' && !p.featured)
  const lab = projects.filter((p) => p.group === 'lab')
  const shown = core.filter((p) => tag === 'all' || p.tags.includes(tag))
  const count = (f: Tag | 'all') => (f === 'all' ? core.length : core.filter((p) => p.tags.includes(f)).length)
  return (
    <section id="projekty" className="section">
      <h2>{t.projects.title}</h2>
      <div className="pj-list">
        {featured.map((p) => (
          <ProjectRow key={p.id} p={p} featured />
        ))}
      </div>

      <h3 className="subhead">{t.projects.coreTitle}</h3>
      <div className="filters" role="group" aria-label="Filtr">
        {(['all', ...TAGS] as const).map((f) => (
          <button key={f} className={tag === f ? 'on' : ''} aria-pressed={tag === f} onClick={() => setTag(f)}>
            {f === 'all' ? t.projects.all : f} <span className="count">{count(f)}</span>
          </button>
        ))}
      </div>
      <div className="pj-list">
        {shown.map((p) => (
          <ProjectRow key={p.id} p={p} />
        ))}
      </div>

      {lab.length > 0 && (
        <>
          <h3 className="subhead">{t.projects.labTitle}</h3>
          <div className="pj-list">
            {lab.map((p) => (
              <ProjectRow key={p.id} p={p} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

/** Okres z wyróżnionym słowem „obecnie” / „present” */
function Period({ text }: { text: string }) {
  const m = text.match(/^(.*?)(obecnie|present)$/)
  if (!m) return <span className="period">{text}</span>
  return (
    <span className="period">
      {m[1]}
      <span className="now-word">{m[2]}</span>
    </span>
  )
}

function Experience() {
  const { t } = useLang()
  return (
    <section id="doswiadczenie" className="section">
      <h2>{t.experience.title}</h2>
      <ol className="timeline">
        {t.experience.items.map((e) => (
          <li key={e.role} className={e.current ? 'current' : ''}>
            <span className="tl-dot" aria-hidden />
            <div className="tl-row">
              <div className="tl-title">
                <strong>{e.role}</strong>
                <span className={`kind ${e.kind === 'Staż' || e.kind === 'Internship' ? 'intern' : ''}`}>{e.kind}</span>
              </div>
              <Period text={e.period} />
            </div>
            <div className="org">{e.org}</div>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Stack() {
  const { t } = useLang()
  return (
    <section id="stack" className="section">
      <h2>{t.stack.title}</h2>
      <div className="stack-grid">
        {t.stack.groups.map((g) => (
          <div className="stack-card" key={g.name}>
            <h4>{g.name}</h4>
            <div className="pills">
              {g.items.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/** Identyfikator formularza Formspree. Jest publiczny (trafia do kodu każdej strony z formularzem);
 *  adres odbiorcy ustawia się w panelu Formspree, nie w kodzie. */
const FORMSPREE_ID = 'myewwqyl'

/** Formularz kontaktowy na @formspree/react (wzorzec z dokumentacji Formspree). */
function ContactForm() {
  const { t } = useLang()
  const [state, handleSubmit] = useForm(FORMSPREE_ID)
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({})

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const found: Record<string, string> = {}
    if (!name) found.name = t.form.errors.name
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = t.form.errors.email
    if (message.length < 10) found.message = t.form.errors.message
    if (data.get('consent') !== 'on') found.consent = t.form.errors.consent
    setClientErrors(found)
    if (Object.keys(found).length) {
      e.preventDefault()
      return
    }
    void handleSubmit(e)
  }

  if (state.succeeded) {
    return (
      <div className="contact-form done" role="status">
        <p>{t.form.sent}</p>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="row-2">
        <label>
          <span>{t.form.name}</span>
          <input name="name" autoComplete="name" maxLength={120} />
          {clientErrors.name && <em className="field-error">{clientErrors.name}</em>}
        </label>
        <label>
          <span>{t.form.email}</span>
          <input name="email" type="email" autoComplete="email" maxLength={200} />
          {clientErrors.email && <em className="field-error">{clientErrors.email}</em>}
          <ValidationError field="email" errors={state.errors} className="field-error" />
        </label>
      </div>
      <label>
        <span>{t.form.message}</span>
        <textarea name="message" rows={5} maxLength={3000} />
        {clientErrors.message && <em className="field-error">{clientErrors.message}</em>}
        <ValidationError field="message" errors={state.errors} className="field-error" />
      </label>
      <label className="check">
        <input name="consent" type="checkbox" />
        <span>{t.form.consent}</span>
        {clientErrors.consent && <em className="field-error">{clientErrors.consent}</em>}
      </label>
      {/* pole-pułapka dla botów (Formspree odrzuca wiadomości, w których je wypełniono) */}
      <input className="hp" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-foot">
        <button className="btn primary" type="submit" disabled={state.submitting}>
          {state.submitting ? t.form.sending : t.form.send}
        </button>
        <span className="form-status" role="status" aria-live="polite">
          {state.errors !== null && !state.submitting && t.form.error}
        </span>
      </div>
    </form>
  )
}

function Contact() {
  const { t } = useLang()
  return (
    <section id="kontakt" className="section contact-section">
      <h2>{t.form.title}</h2>
      <p className="form-lead">{t.form.lead}</p>
      <ContactForm />
      <div className="contact-card">
        <span className="eyebrow">{t.contact.title}</span>
        <h3 className="contact-heading">{t.contact.heading}</h3>
        <p>{t.contact.text}</p>
        <div className="actions">
          <a className="btn primary" href="/cv/CV-Karol-Idzkowski-PL.pdf" download>
            {t.cv.pl} · {t.cv.download}
          </a>
          <a className="btn" href="/cv/CV-Karol-Idzkowski-EN.pdf" download>
            {t.cv.en} · {t.cv.download}
          </a>
          <a className="btn" href="https://github.com/Keryyyl" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn" href="https://www.linkedin.com/in/karol-idzkowski-2278b633b/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <footer className="site-footer">
      <span>{t.contact.copyright}</span>
      <a href="mailto:karol.idzkowski06@gmail.com">karol.idzkowski06@gmail.com</a>
      <button className="ghost" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        {t.contact.back}
      </button>
    </footer>
  )
}

/** Tło całej strony: kropki (kropki przesuwają się wolniej niż treść przy przewijaniu)
 *  oraz reflektor podążający za kursorem. Pozycja zapisywana w zmiennych CSS na <html>. */
function BackgroundDots() {
  useEffect(() => {
    const root = document.documentElement
    let scrollFrame = 0
    let mouseFrame = 0
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight * 0.3 }
    const updateScroll = () => {
      scrollFrame = 0
      root.style.setProperty('--scroll-y', String(window.scrollY))
    }
    const updateMouse = () => {
      mouseFrame = 0
      root.style.setProperty('--mouse-x', `${mouse.x}px`)
      root.style.setProperty('--mouse-y', `${mouse.y}px`)
    }
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll)
    }
    const onMove = (e: MouseEvent) => {
      mouse = { x: e.clientX, y: e.clientY }
      if (!mouseFrame) mouseFrame = requestAnimationFrame(updateMouse)
    }
    updateScroll()
    updateMouse()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMove)
      if (scrollFrame) cancelAnimationFrame(scrollFrame)
      if (mouseFrame) cancelAnimationFrame(mouseFrame)
    }
  }, [])
  return (
    <>
      <div className="bg-dots" aria-hidden />
      <div className="bg-spot" aria-hidden />
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <BackgroundDots />
      <div className="page">
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />
      </div>
    </LangProvider>
  )
}
