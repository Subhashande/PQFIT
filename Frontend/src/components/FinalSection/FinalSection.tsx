import { useRef } from 'react'
import React from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import neonPortraitBg from '../../assets/images/Neon_Green_Gym_Portrait.png'
import { GreenPulse } from '../animations'
import './FinalSection.css'

export const FinalSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.12 })
  const reducedMotion = useReducedMotion() ?? false

  return (
    <section ref={sectionRef} className="pq-future-hero-section" id="future-self" aria-labelledby="pq-future-hero-title">
      {/* Background Neon Green Gym Portrait */}
      <div className="pq-future-hero-bg-layer" aria-hidden="true">
        <img
          src={neonPortraitBg}
          alt=""
          className="pq-future-hero-bg-img"
          loading="lazy"
        />
        <motion.div
          className="pq-future-hero-energy"
          aria-hidden="true"
          animate={
            isInView && !reducedMotion
                ? { opacity: [0.2, 0.42, 0.2], x: ['-4%', '4%', '-4%'] }
              : { opacity: 0.14, x: '0%' }
          }
          transition={
            isInView && !reducedMotion
              ? { duration: 4.3, ease: 'easeInOut', repeat: Infinity }
              : { duration: 0 }
          }
        />
        <GreenPulse
          className="pq-future-hero-sweep"
          mode="sweep"
          duration={7.8}
          delay={0.4}
        />
        <div className="pq-future-hero-overlay" />
      </div>

      <div className="pq-future-hero-container">
        {/* Left Column: Badge, Typography & CTAs */}
        <div className="pq-future-hero-content">
          {/* Badge */}
          <div className="pq-future-hero-badge">Consistency Club</div>

          {/* Headline */}
          <motion.h2
            id="pq-future-hero-title"
            className="pq-future-hero-title"
            initial={reducedMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
            animate={
              reducedMotion || isInView
                ? { clipPath: 'inset(0 0% 0 0)' }
                : { clipPath: 'inset(0 100% 0 0)' }
            }
            transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            YOUR FUTURE FITNESS SELF <br />
            IS BUILT BY WHAT <span>YOU DO TODAY.</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            className="pq-future-hero-description"
            initial={reducedMotion ? false : { opacity: 0, x: -12 }}
            animate={reducedMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.18 }}
          >
            You don't have to be the strongest person in the gym. You just have
            to begin—and keep showing up. PQ FIT helps you make consistency
            visible, progress measurable, and fitness more connected.
          </motion.p>

          {/* Highlight Subheadline */}
          <motion.div
            className="pq-future-hero-highlight"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.28 }}
          >
            <div className="pq-future-hero-bar" />
            <div>
              Start Small. Stay Consistant. <span>Raise Your PQ.</span>
            </div>
          </motion.div>

          {/* CTA Buttons Row */}
          <motion.div
            className="pq-future-hero-cta-group"
            initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 14, scale: 0.98 }
            }
            transition={{
              type: 'spring',
              stiffness: 130,
              damping: 19,
              delay: reducedMotion ? 0 : 0.38,
            }}
          >
            <motion.a
              href="#join"
              className="pq-future-primary-cta"
              animate={
                isInView && !reducedMotion
                  ? {
                      boxShadow: [
                        '0 4px 20px rgba(57,245,61,0.26)',
                        '0 6px 30px rgba(57,245,61,0.58)',
                        '0 4px 20px rgba(57,245,61,0.26)',
                      ],
                    }
                  : undefined
              }
              transition={{
                boxShadow: {
                  duration: 3.6,
                  ease: 'easeInOut',
                  repeat: isInView && !reducedMotion ? Infinity : 0,
                },
              }}
              whileHover={reducedMotion ? undefined : { scale: 1.06, y: -5 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            >
              <span>Join The PQ FIT Movement</span>
              <ChevronRight size={18} strokeWidth={2.8} />
            </motion.a>

            <motion.a
              href="#owner"
              className="pq-future-secondary-cta"
              whileHover={reducedMotion ? undefined : { scale: 1.05, y: -4 }}
              whileTap={reducedMotion ? undefined : { scale: 0.975 }}
            >
              <span>I'm a Gym Owner</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FinalSection
