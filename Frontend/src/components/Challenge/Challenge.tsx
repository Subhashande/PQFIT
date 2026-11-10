import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import challengeVisual from '../../assets/images/challenge-visual.jpeg'
import { CountUp, GreenPulse, StaggerContainer, StaggerItem } from '../animations'
import './Challenge.css'

const statistics = [
  { value: 70, suffix: '%', label: 'Start strong' },
  { value: 10, prefix: 'ONLY ', suffix: '%', label: 'Stay consistent' },
  { display: 'CONSISTENCY', label: 'Creates real results' },
]

function Challenge() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })
  const reducedMotion = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const visualY = useTransform(scrollYProgress, [0, 1], [36, -36])
  const visualScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08])

  return (
    <section
      ref={sectionRef}
      className="pq-challenge"
      id="pq-challenge"
      aria-labelledby="pq-challenge-title"
    >
      <GreenPulse className="pq-challenge__ambient-pulse" duration={3.8} />
      <GreenPulse className="pq-challenge__ambient-sweep" mode="sweep" duration={9.2} delay={0.7} />
      <div className="pq-challenge__inner">
        <motion.img
          className="pq-challenge__visual"
          src={challengeVisual}
          alt=""
          aria-hidden="true"
          initial={reducedMotion ? false : { opacity: 0, x: 42 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ y: reducedMotion ? 0 : visualY, scale: reducedMotion ? 1 : visualScale }}
        />

        <div className="pq-challenge__content">
          <p className="pq-challenge__label">T H E C H A L L E N G E</p>

          <motion.h2
            id="pq-challenge-title"
            className="pq-challenge__title"
            initial={reducedMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
            animate={
              reducedMotion || isInView
                ? { clipPath: 'inset(0 0% 0 0)' }
                : { clipPath: 'inset(0 100% 0 0)' }
            }
            transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="pq-challenge__title-line">STARTING IS EASY.</span>
            <span className="pq-challenge__title-line">STAYING CONSISTENT</span>
            <span className="pq-challenge__title-line">
              IS <span className="pq-challenge__accent">HARD.</span>
            </span>
          </motion.h2>

          <motion.p
            className="pq-challenge__description"
            initial={reducedMotion ? false : { opacity: 0, x: -14 }}
            animate={reducedMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.18 }}
          >
            <span className="pq-challenge__description-line">Motivation comes and goes.</span>
            <span className="pq-challenge__description-line">
              Consistency is what moves you forward.
            </span>
          </motion.p>

          {/* `#pq-score` is the anchor reserved for the next section. */}
          <motion.a
            className="pq-challenge__cta"
            href="#pq-score"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.3 }}
            whileHover={reducedMotion ? undefined : { y: -3, scale: 1.025 }}
            whileTap={reducedMotion ? undefined : { scale: 0.975 }}
          >
            <span>See the Difference</span>
            <span className="pq-challenge__cta-icon" aria-hidden="true">
              <ChevronRight size={18} strokeWidth={1.5} />
            </span>
          </motion.a>

          <div className="pq-challenge__rule" aria-hidden="true" />

          <StaggerContainer className="pq-challenge__stats">
            {statistics.map((stat) => (
              <StaggerItem className="pq-challenge__stat" key={stat.label}>
                <motion.p
                  key="value"
                  className="pq-challenge__stat-value"
                  whileHover={reducedMotion ? undefined : { scale: 1.08, x: 4 }}
                >
                  {'display' in stat ? (
                    stat.display
                  ) : (
                    <CountUp
                      value={stat.value}
                      prefix={'prefix' in stat ? stat.prefix : undefined}
                      suffix={'suffix' in stat ? stat.suffix : undefined}
                    />
                  )}
                </motion.p>
                <p key="label" className="pq-challenge__stat-label">{stat.label}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}

export default Challenge
