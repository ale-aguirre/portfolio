'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { usePostHog } from 'posthog-js/react'
import { useLang } from '../context/LangContext'

const clipReveal = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] as const },
  },
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay: number) => ({
    opacity: 1,
    transition: { duration: 0.5, delay, ease: 'easeOut' as const },
  }),
}

const slideUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.33, 1, 0.68, 1] as const },
  }),
}

export default function Hero() {
  const posthog = usePostHog()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { t } = useLang()

  return (
    <section
      ref={ref}
      className="hero-section"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(6.5rem, 12vw, 8rem) clamp(1.5rem, 6vw, 5rem) clamp(3rem, 6vw, 4rem)',
      }}
    >
      <div style={{ maxWidth: '760px', position: 'relative', zIndex: 2 }}>
        <motion.div
          variants={clipReveal}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ overflow: 'hidden' }}
        >
          <h1
            className="hero-name"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.25rem, 7vw, 4.5rem)',
              fontWeight: 400,
              letterSpacing: '0.01em',
              color: 'var(--text)',
              lineHeight: 1.05,
              overflowWrap: 'break-word',
            }}
          >
            Alexis Aguirre
          </h1>
        </motion.div>

        <motion.p
          custom={0.35}
          variants={slideUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            fontFamily: 'var(--font-head)',
            fontSize: 'clamp(1.3rem, 3vw, 1.85rem)',
            color: 'var(--text)',
            fontWeight: 500,
            lineHeight: 1.4,
            maxWidth: '30ch',
            margin: 'clamp(1.25rem, 3vw, 1.75rem) 0',
            borderLeft: '2px solid var(--accent)',
            paddingLeft: '1rem',
          }}
        >
          {t.hero.thesis}
        </motion.p>

        <motion.p
          custom={0.5}
          variants={slideUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 1.6vw, 1rem)',
            color: 'var(--text-muted)',
            fontWeight: 300,
            lineHeight: 1.6,
            maxWidth: '48ch',
            marginBottom: '0.75rem',
          }}
        >
          {t.hero.role}
        </motion.p>

        <motion.span
          custom={0.6}
          variants={fadeIn}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'block',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-ghost)',
            marginBottom: 'clamp(1.75rem, 4vw, 2.5rem)',
          }}
        >
          {t.hero.location}
        </motion.span>

        <motion.div
          custom={0.75}
          variants={slideUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
        >
          <motion.a
            href="#projects"
            onClick={() => posthog?.capture('click_cta_work')}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              padding: '0.8rem 1.2rem',
              background: 'var(--accent)',
              color: '#000',
              borderRadius: '2px',
              textDecoration: 'none',
              fontSize: '0.8rem',
              fontWeight: 600,
              fontFamily: 'var(--font-body)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {t.hero.ctaWork}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </motion.a>

          <motion.a
            href="mailto:aguirrealexis.cba@gmail.com"
            onClick={() => posthog?.capture('click_cta_contact')}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              padding: '0.8rem 1.2rem',
              background: 'transparent',
              color: 'var(--text-muted)',
              border: '1px solid var(--border)',
              borderRadius: '2px',
              textDecoration: 'none',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-body)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.currentTarget.style.borderColor = 'var(--border-hover)'
              e.currentTarget.style.color = 'var(--text)'
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-muted)'
            }}
          >
            {t.hero.ctaContact}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
