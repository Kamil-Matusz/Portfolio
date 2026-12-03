import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import {
  hrefFor,
  iconFor,
  identity,
  links,
  stackGroups,
  useLang,
  useSite,
} from './content'
import type { IconKey, RouteId, Tech } from './content'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function useTypewriter(words: readonly string[]) {
  const [text, setText] = useState('')
  const still = prefersReducedMotion()

  useEffect(() => {
    if (still) return

    let word = 0
    let length = 0
    let deleting = false
    let timer = 0

    const tick = () => {
      const full = words[word]
      length += deleting ? -1 : 1
      setText(full.slice(0, length))

      let delay = deleting ? 40 : 85
      if (!deleting && length === full.length) {
        deleting = true
        delay = 1800
      } else if (deleting && length === 0) {
        deleting = false
        word = (word + 1) % words.length
        delay = 400
      }
      timer = window.setTimeout(tick, delay)
    }

    timer = window.setTimeout(tick, 500)
    return () => window.clearTimeout(timer)
  }, [words, still])

  return still ? words[0] : text
}

function external(href: string) {
  return href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noreferrer' }
}

function Section({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: ReactNode
}) {
  return (
    <section id={id} className="section reveal" aria-labelledby={`${id}-label`}>
      <h2 className="section__title" id={`${id}-label`}>
        {label}
      </h2>
      {children}
    </section>
  )
}

function PageHead({ title, lead }: { title: string; lead: string }) {
  const { profile } = useSite()

  return (
    <header className="pagehead reveal">
      <p className="eyebrow">{profile.role}</p>
      <h1 className="pagehead__title">{title}</h1>
      <p className="pagehead__lead">{lead}</p>
    </header>
  )
}

function Mark({
  icon,
  className = 'icon',
  brand = true,
}: {
  icon: IconKey
  className?: string
  brand?: boolean
}) {
  return (
    <svg
      className={className}
      style={brand ? { color: `var(--brand-${icon})` } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <use href={`#i-${icon}`} />
    </svg>
  )
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => {
        const icon = iconFor(item)

        return (
          <li key={item} className="tag">
            {icon && <Mark icon={icon} className="icon icon--tag" />}
            {item}
          </li>
        )
      })}
    </ul>
  )
}

function Next({ to }: { to: RouteId }) {
  const lang = useLang()
  const { nav, ui } = useSite()

  return (
    <nav className="next reveal">
      <Link className="card next__link" to={hrefFor(lang, to)}>
        <span>
          <span className="mono">{ui.next}</span>
          <span className="next__label">{nav[to].label}</span>
        </span>
        <span className="next__arrow" aria-hidden="true">
          →
        </span>
      </Link>
    </nav>
  )
}

function Chips({ items }: { items: readonly Tech[] }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item.name} className="chip">
          <Mark icon={item.icon} />
          {item.name}
        </li>
      ))}
    </ul>
  )
}

export function Socials() {
  return (
    <ul className="socials">
      {links.map((link) => (
        <li key={link.label}>
          <a className="social" href={link.href} aria-label={link.label} {...external(link.href)}>
            <Mark icon={link.icon} brand={false} />
          </a>
        </li>
      ))}
    </ul>
  )
}

function CodeCard() {
  const { profile } = useSite()
  const p = (text: string) => <span className="tok-p">{text}</span>
  const s = (text: string) => <span className="tok-s">'{text}'</span>
  const entry = (key: string, value: ReactNode) => (
    <span className="code__line">
      {'  '}
      {key}
      {p(': ')}
      {value}
      {p(',')}
    </span>
  )

  return (
    <figure className="code" aria-hidden="true">
      <div className="code__bar">
        <span className="code__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mono">whoami.ts</span>
      </div>
      <pre className="code__body">
        <code>
          <span className="code__line">
            <span className="tok-k">const</span> engineer {p('= {')}
          </span>
          {entry('name', s(`${identity.firstName} ${identity.lastName}`))}
          {entry('role', s(profile.role))}
          {entry('location', s(identity.location))}
          {entry(
            'stack',
            <>
              {p('[')}
              {stackGroups.backend.map((tech, index) => (
                <Fragment key={tech.name}>
                  {index > 0 && p(', ')}
                  {s(tech.name)}
                </Fragment>
              ))}
              {p(']')}
            </>,
          )}
          {entry('available', <span className="tok-b">{String(identity.available)}</span>)}
          <span className="code__line">{p('}')}</span>
        </code>
      </pre>
    </figure>
  )
}

export function Home() {
  const lang = useLang()
  const { nav, profile, ui } = useSite()
  const typed = useTypewriter(profile.taglines)

  return (
    <>
      <header className="hero">
        <div className="hero__text">
          <p className="eyebrow">
            {ui.hello}{' '}
            <span className="wave" aria-hidden="true">
              👋🏻
            </span>
          </p>
          <h1 className="hero__name">
            {ui.iam} <strong>{identity.firstName} {identity.lastName}</strong>
          </h1>
          <p className="hero__typed" aria-label={profile.taglines.join(', ')}>
            <span className="hero__prompt" aria-hidden="true">
              $
            </span>
            <span aria-hidden="true">{typed}</span>
            <i className="caret" aria-hidden="true" />
          </p>

          <ul className="hero__meta">
            <li className="badge">
              {identity.available && <i className="dot" aria-hidden="true" />}
              {profile.availableNote}
            </li>
            <li className="badge">{identity.location}</li>
          </ul>

          <div className="hero__cta">
            <Link className="btn btn--primary" to={hrefFor(lang, 'projects')}>
              {nav.projects.label}
            </Link>
            <Link className="btn" to={hrefFor(lang, 'contact')}>
              {nav.contact.label}
            </Link>
            <Socials />
          </div>
        </div>

        <CodeCard />
      </header>

      <Section id="about" label={ui.about}>
        <div className="about">
          <div className="card">
            {profile.intro.map((paragraph) => (
              <p key={paragraph} className="prose">
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="metrics">
            {profile.metrics.map((metric) => (
              <li key={metric.label} className="card card--hover metric">
                <p className="metric__value">
                  {metric.value}
                  {metric.unit && <small>{metric.unit}</small>}
                </p>
                <p className="metric__label">{metric.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Next to="experience" />
    </>
  )
}

export function Experience() {
  const { pages, profile } = useSite()

  return (
    <>
      <PageHead {...pages.experience} />
      <ol className="timeline page__body reveal">
        {profile.work.map((job) => {
          const stacked = job.roles.length > 1
          return (
            <li key={job.company} className="timeline__item">
              <article className="card card--hover">
                <header className="entry__head">
                  <div>
                    <h2 className="entry__title">{job.company}</h2>
                    <p className="entry__meta">
                      {job.meta} · {job.location}
                    </p>
                  </div>
                  <span className="pill">{job.period}</span>
                </header>
                <ul className={stacked ? 'roles roles--stacked' : 'roles'}>
                  {job.roles.map((role) => (
                    <li key={role.title} className="role">
                      <div className="role__head">
                        <h3 className="role__title">{role.title}</h3>
                        {stacked && <span className="role__period mono">{role.period}</span>}
                      </div>
                      {role.summary && <p className="entry__summary">{role.summary}</p>}
                      {role.points.length > 0 && (
                        <ul className="entry__points">
                          {role.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
                <Tags items={job.stack} />
              </article>
            </li>
          )
        })}
      </ol>
      <Next to="education" />
    </>
  )
}

export function Education() {
  const { pages, profile } = useSite()

  return (
    <>
      <PageHead {...pages.education} />
      <ol className="timeline page__body reveal">
        {profile.education.map((school) => (
          <li key={school.school} className="timeline__item">
            <article className="card card--hover">
              <header className="entry__head">
                <div>
                  <h2 className="entry__title">{school.school}</h2>
                  <p className="entry__meta">
                    {school.degree} · {school.field}
                  </p>
                </div>
                <span className="pill">{school.period}</span>
              </header>
            </article>
          </li>
        ))}
      </ol>
      <Next to="projects" />
    </>
  )
}

export function Projects() {
  const { pages, profile } = useSite()

  return (
    <>
      <PageHead {...pages.projects} />
      <div className="projects page__body reveal">
        {profile.projects.map((project) => (
          <a
            key={project.name}
            className="card card--hover project"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            <div className="project__top">
              <span className="pill">{project.year}</span>
              <span className="project__link" aria-hidden="true">
                <Mark icon="github" brand={false} />↗
              </span>
            </div>
            <h2 className="project__title">{project.name}</h2>
            <p className="project__summary">{project.summary}</p>
            <Tags items={project.stack} />
          </a>
        ))}
      </div>
    </>
  )
}

export function Stack() {
  const { pages, profile, ui } = useSite()

  return (
    <>
      <PageHead {...pages.stack} />
      <div className="stack page__body reveal">
        {profile.stack.map((group) => (
          <div key={group.group} className="card card--hover">
            <h2 className="stack__title">{group.group}</h2>
            <Chips items={group.items} />
          </div>
        ))}
        <div className="card card--hover certs">
          <h2 className="stack__title">{ui.certifications}</h2>
          <ul className="certs__list">
            {profile.certifications.map((cert) => (
              <li key={cert.code} className="cert">
                <img className="cert__badge" src={cert.badge} alt="" width="100" height="100" loading="lazy" />
                <div className="cert__body">
                  <h3 className="cert__name">
                    {cert.name} <span className="pill mono">{cert.code}</span>
                  </h3>
                  <p className="cert__meta mono">
                    {ui.issuedBy} {cert.issuer} · {cert.issued}
                  </p>
                  <p className="cert__skills">{cert.skills.join(' · ')}</p>
                  <a className="btn cert__verify" href={cert.href} target="_blank" rel="noreferrer">
                    <Mark icon={cert.icon} />
                    {ui.verify} ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export function Contact() {
  const { pages } = useSite()

  return (
    <>
      <PageHead {...pages.contact} />
      <div className="contact page__body reveal">
        {links.map((link) => (
          <a key={link.label} className="card card--hover contact-card" href={link.href} {...external(link.href)}>
            <span className="contact-card__icon">
              <Mark icon={link.icon} brand={false} />
            </span>
            <span>
              <span className="contact-card__label mono">{link.label}</span>
              <span className="contact-card__value">{link.value}</span>
            </span>
          </a>
        ))}
      </div>
    </>
  )
}

export function NotFound() {
  const lang = useLang()
  const { ui } = useSite()

  return (
    <>
      <PageHead title="404" lead={ui.notFoundLead} />
      <div className="page__body reveal">
        <Link className="card next__link" to={hrefFor(lang, 'home')}>
          <span>
            <span className="mono">{ui.back}</span>
            <span className="next__label">{ui.home}</span>
          </span>
          <span className="next__arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </>
  )
}
