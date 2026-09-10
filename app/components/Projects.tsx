'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { usePostHog } from 'posthog-js/react'
import { useLang } from '../context/LangContext'
import { caseStudies, moreWork } from '../data/projects'

const STATUS_COLORS = {
  production: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e', dot: '#22c55e' },
  'active dev': { bg: 'rgba(0,217,255,0.08)', text: 'var(--accent)', dot: 'var(--accent)' },
  beta: { bg: 'rgba(245,158,11,0.1)', text: '#f59e0b', dot: '#f59e0b' },
}

function CaseCard({ id, index, inView }: { id: 'job-hunter' | 'intent-gate' | 'docunify'; index: number; inView: boolean }) {
  const posthog = usePostHog()
  const { t } = useLang()
  const project = caseStudies.find(p => p.id === id)!
  const copy = t.projects.items[id]
  const statusStyle = STATUS_COLORS[project.status]

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 1.15fr)',
        gap: 'clamp(1.5rem, 3vw, 2.5rem)',
        padding: 'clamp(1.5rem, 3vw, 2.25rem) 0',
        borderBottom: '1px solid var(--border)',
      }}
      className="case-card"
    >
      {/* Visual */}
      <div>
        {project.pendingAsset ? (
          <div style={{
            aspectRatio: '16 / 10',
            border: '1px dashed var(--border-hover)',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.015)',
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--text-ghost)',
            }}>
              {t.projects.pendingAsset}
            </span>
          </div>
        ) : (
          <div style={{
            aspectRatio: '16 / 10',
            borderRadius: '6px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
          }}>
            <img
              src={project.image}
              alt={project.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <h3 style={{
            fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 500,
            color: 'var(--text)',
          }}>
            {project.name}
          </h3>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
            padding: '0.18rem 0.5rem', borderRadius: '20px',
            fontSize: '0.6rem', letterSpacing: '0.06em',
            color: statusStyle.text, background: statusStyle.bg,
            fontFamily: 'var(--font-mono)',
          }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: statusStyle.dot }} />
            {project.status}
          </span>
          {project.client && (
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
              color: 'var(--text-ghost)',
            }}>
              {project.client}
            </span>
          )}
          {project.url && (
            <a
              href={project.url} target="_blank" rel="noopener noreferrer"
              onClick={() => posthog?.capture('view_project', { project: project.id })}
              style={{ marginLeft: 'auto', color: 'var(--text-ghost)', display: 'flex' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
              </svg>
            </a>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'var(--accent)',
            }}>{t.projects.problem}</span>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, fontWeight: 300, marginTop: '0.3rem' }}>
              {copy.problem}
            </p>
          </div>
          <div>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'var(--accent)',
            }}>{t.projects.decision}</span>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, fontWeight: 300, marginTop: '0.3rem' }}>
              {copy.decision}
            </p>
          </div>
          <div>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'var(--accent)',
            }}>{t.projects.result}</span>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.6, fontWeight: 300, marginTop: '0.3rem' }}>
              {copy.result}
            </p>
          </div>
        </div>

        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text)',
          padding: '0.4rem 0.7rem', border: '1px solid var(--border)', borderRadius: '3px',
          width: 'fit-content',
        }}>
          {copy.metric}
        </p>

        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
          {project.stack.map(s => (
            <span key={s} style={{
              fontSize: '0.58rem', padding: '0.12rem 0.45rem', borderRadius: '2px',
              border: '1px solid var(--border)', color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
            }}>{s}</span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 700px) {
          :global(.case-card) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.article>
  )
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()

  return (
    <section id="projects" style={{
      padding: 'clamp(3rem,6vw,5rem) clamp(1.5rem,6vw,5rem)',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '1.5rem' }}
        >
          <span style={{
            display: 'block',
            fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)',
            marginBottom: '0.5rem',
          }}>
            {t.projects.sectionLabel}
          </span>
          <h2 style={{
            fontFamily: 'var(--font-head)', fontSize: 'clamp(1.6rem, 3.4vw, 2.4rem)',
            fontWeight: 500, color: 'var(--text)', lineHeight: 1.15, letterSpacing: '-0.02em',
          }}>
            {t.projects.sectionTitle}
          </h2>
        </motion.div>

        <div>
          {caseStudies.map((p, i) => (
            <CaseCard key={p.id} id={p.id} index={i} inView={inView} />
          ))}
        </div>

        {/* More work — one line each, on purpose. These are real and live,
            just not the three cases the front page argues from. */}
        <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
          <span style={{
            display: 'block',
            fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
            letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-ghost)',
            marginBottom: '0.85rem',
          }}>
            {t.projects.moreWorkLabel}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {moreWork.map(item => (
              <div key={item.id} style={{
                display: 'flex', gap: '0.6rem', alignItems: 'baseline', flexWrap: 'wrap',
                fontFamily: 'var(--font-body)', fontSize: '0.82rem',
              }}>
                {item.url ? (
                  <a
                    href={item.url} target="_blank" rel="noopener noreferrer"
                    style={{ color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', textDecoration: 'none', borderBottom: '1px solid var(--border-hover)' }}
                  >
                    {item.name}
                  </a>
                ) : (
                  <span style={{ color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>{item.name}</span>
                )}
                <span style={{ color: 'var(--text-muted)', fontWeight: 300 }}>
                  {t.projects.moreWorkItems[item.id as keyof typeof t.projects.moreWorkItems]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
