import { useEffect, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import {
  LangContext,
  content,
  currentRouteId,
  defaultLang,
  hrefFor,
  identity,
  langs,
  pageIds,
  routeIds,
} from './content'
import type { Lang, PageId } from './content'
import { Contact, Education, Experience, Home, NotFound, Projects, Socials, Stack } from './pages'
import './App.css'

const views: Readonly<Record<PageId, ReactElement>> = {
  experience: <Experience />,
  education: <Education />,
  projects: <Projects />,
  stack: <Stack />,
  contact: <Contact />,
}

function useScroll() {
  const [state, setState] = useState({ progress: 0, y: 0 })

  useEffect(() => {
    let frame = 0

    const read = () => {
      frame = 0
      const scrollable = document.body.scrollHeight - window.innerHeight
      const y = window.scrollY
      setState({ progress: scrollable > 0 ? y / scrollable : 0, y })
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read)
    }

    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return state
}

function useReveal(key: string) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])
}

function useScrollReset(key: string) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [key])
}

function alternate(hreflang: string, href: string) {
  const selector = `link[rel="alternate"][hreflang="${hreflang}"]`
  let link = document.head.querySelector<HTMLLinkElement>(selector)
  if (!link) {
    link = document.createElement('link')
    link.rel = 'alternate'
    link.hreflang = hreflang
    document.head.appendChild(link)
  }
  link.href = href
}

function useDocumentHead(lang: Lang, pathname: string) {
  useEffect(() => {
    const { pages, ui } = content[lang]
    const id = currentRouteId(pathname, lang)

    document.documentElement.lang = lang
    document.title = id === 'home' ? ui.siteTitle : `${pages[id].title} / ${ui.siteTitle}`

    const root = window.location.origin + import.meta.env.BASE_URL.replace(/\/$/, '')
    for (const code of langs) alternate(code, root + hrefFor(code, id))
    alternate('x-default', root + hrefFor(defaultLang, id))
  }, [lang, pathname])
}

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const reach = 130
    let width = 0
    let height = 0
    let frame = 0
    let dots: { x: number; y: number; vx: number; vy: number; r: number }[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(80, (width * height) / 18000))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.5 + 0.6,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const dot of dots) {
        dot.x = (dot.x + dot.vx + width) % width
        dot.y = (dot.y + dot.vy + height) % height
      }

      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const distance = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y)
          if (distance > reach) continue
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - distance / reach) * 0.22})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(dots[i].x, dots[i].y)
          ctx.lineTo(dots[j].x, dots[j].y)
          ctx.stroke()
        }
      }

      ctx.fillStyle = 'rgba(52, 211, 153, 0.65)'
      for (const dot of dots) {
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2)
        ctx.fill()
      }

      frame = window.requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      window.cancelAnimationFrame(frame)
      if (!document.hidden) frame = window.requestAnimationFrame(draw)
    }

    resize()
    frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}

function Brand() {
  return (
    <>
      {identity.firstName}
      <span>.</span>
      <b>{identity.lastName}</b>
    </>
  )
}

function Nav({ lang, progress, scrolled }: { lang: Lang; progress: number; scrolled: boolean }) {
  const { pathname } = useLocation()
  const { nav, ui } = content[lang]
  const here = currentRouteId(pathname, lang)
  const [open, setOpen] = useState(false)

  const classes = ['nav', scrolled && 'nav--scrolled', open && 'nav--open'].filter(Boolean).join(' ')

  return (
    <header className={classes}>
      <NavLink className="nav__brand" to={hrefFor(lang, 'home')} onClick={() => setOpen(false)}>
        <Brand />
      </NavLink>

      <button
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="nav-menu"
        aria-label={ui.menu}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className="nav__menu" id="nav-menu" onClick={() => setOpen(false)}>
        <nav className="nav__links" aria-label={ui.nav}>
          {routeIds.map((id) => (
            <NavLink key={id} to={hrefFor(lang, id)} className="nav__link" end>
              {nav[id].label}
            </NavLink>
          ))}
        </nav>

        <nav className="nav__lang" aria-label={ui.language}>
          {langs.map((code) => (
            <Link
              key={code}
              to={hrefFor(code, here)}
              className="nav__lang-link"
              aria-current={code === lang ? 'true' : undefined}
              hrefLang={code}
            >
              {code.toUpperCase()}
            </Link>
          ))}
        </nav>
      </div>

      <div className="nav__progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  )
}

function Footer({ lang }: { lang: Lang }) {
  const { nav, profile, ui } = content[lang]

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="nav__brand">
            <Brand />
          </p>
          <p className="footer__text">
            {profile.role} · {identity.location}
          </p>
          <p className="footer__text">{profile.availableNote}</p>
        </div>

        <div>
          <h2 className="footer__title">{ui.nav}</h2>
          <ul className="footer__links">
            {routeIds.map((id) => (
              <li key={id}>
                <Link to={hrefFor(lang, id)}>{nav[id].label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer__title">{nav.contact.label}</h2>
          <Socials />
        </div>
      </div>

      <div className="footer__bottom">
        <span>
          © {new Date().getFullYear()} {identity.firstName} {identity.lastName}
        </span>
        <span>
          {ui.builtWith}{' '}
          <i className="heart" aria-hidden="true">
            ♥
          </i>
        </span>
      </div>
    </footer>
  )
}

function Site({ lang }: { lang: Lang }) {
  const { pathname } = useLocation()
  const { nav, ui } = content[lang]
  const { progress, y } = useScroll()
  const showTop = y > 480

  useScrollReset(pathname)
  useReveal(pathname)
  useDocumentHead(lang, pathname)

  return (
    <LangContext.Provider value={lang}>
      <a className="skip" href="#main">
        {ui.skip}
      </a>

      <Particles />
      <Nav lang={lang} progress={progress} scrolled={y > 8} />

      <main className="page" id="main">
        <Routes>
          <Route index element={<Home />} />
          {pageIds.map((id) => (
            <Route key={id} path={nav[id].path} element={views[id]} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer lang={lang} />

      <button
        type="button"
        className={showTop ? 'totop totop--on' : 'totop'}
        aria-label={ui.backToTop}
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0 })}
      >
        ↑
      </button>
    </LangContext.Provider>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/en/*" element={<Site lang="en" />} />
      <Route path="/*" element={<Site lang="pl" />} />
    </Routes>
  )
}

export default App
