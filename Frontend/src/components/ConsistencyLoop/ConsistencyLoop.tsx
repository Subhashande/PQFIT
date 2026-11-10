import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { FadeUp, GreenPulse, StaggerContainer, StaggerItem } from '../animations'
import {
  ArrowRight,
  BarChart3,
  CalendarCheck2,
  Gift,
  RotateCw,
  Target,
  TrendingUp,
  UsersRound,
} from 'lucide-react'
import consistencyBackground from '../../assets/images/consistency-background.png'
import consistencyPhone from '../../assets/images/consistency-phone-cutout.png'
import './ConsistencyLoop.css'

const steps = [
  {
    number: '01',
    title: 'Show Up',
    description: 'Attend your session and log your workout.',
    icon: CalendarCheck2,
    position: 'top',
  },
  {
    number: '02',
    title: 'Get Your Free Plans',
    description: 'Get your workout and meal plans for free.',
    icon: Gift,
    position: 'upper-right',
  },
  {
    number: '03',
    title: 'Track Your Progress',
    description: 'Build your activity history, track your progress, and improve your PQ Score.',
    icon: BarChart3,
    position: 'lower-right',
  },
  {
    number: '04',
    title: 'Stay Accountable',
    description: 'Review your progress and work towards your goals.',
    icon: Target,
    position: 'bottom',
  },
  {
    number: '05',
    title: 'Compete & Connect',
    description: 'Join challenges, celebrate milestones, and grow together.',
    icon: UsersRound,
    position: 'lower-left',
  },
  {
    number: '06',
    title: 'Keep Growing',
    description: 'Get better support from trainers, your gym, and your community.',
    icon: TrendingUp,
    position: 'upper-left',
  },
]

function ConsistencyLoop() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 })
  const reducedMotion = useReducedMotion() ?? false

  return (
    <section
      ref={sectionRef}
      className="pq-consistency"
      id="consistency-loop"
      aria-labelledby="pq-consistency-title"
      style={{ backgroundImage: `url(${consistencyBackground})` }}
    >
      <GreenPulse className="pq-consistency__ambient-pulse" duration={4.1} />
      <GreenPulse
        className="pq-consistency__ambient-sweep"
        mode="sweep"
        duration={8.8}
        delay={0.9}
      />
      <div className="pq-consistency__inner">
        <FadeUp className="pq-consistency__content">
          <div className="pq-consistency__eyebrow">
            <RotateCw size={17} strokeWidth={2.2} aria-hidden="true" />
            <span>The Consistency Loop</span>
          </div>

          <h2 className="pq-consistency__title" id="pq-consistency-title">
            PLAN, BOOK, TRAIN
            <br />
            AND STAY <span>CONSISTENT.</span>
          </h2>

          <p className="pq-consistency__description">
            Book gym sessions, track your workouts, build consistency, and grow with your trainers
            and community — all in one place.
          </p>

          <a className="pq-consistency__cta" href="#join">
            <span>Explore Smart Booking</span>
            <ArrowRight size={20} strokeWidth={2.4} aria-hidden="true" />
          </a>
        </FadeUp>

        <div className="pq-consistency__visual" aria-label="The six-step consistency cycle">
          <div className="pq-consistency__stage">
            <svg
              className="pq-consistency__arrows"
              viewBox="0 0 900 680"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="pq-consistency-arrowhead"
                  markerWidth="12"
                  markerHeight="12"
                  refX="9.5"
                  refY="6"
                  orient="auto"
                  markerUnits="strokeWidth"
                >
                  <path
                    d="M 0 2.5 C 3 2.5, 6.5 4, 9.5 6 C 6.5 8, 3 9.5, 0 9.5 C 1.5 7.5, 1.5 4.5, 0 2.5 Z"
                    fill="currentColor"
                  />
                </marker>
              </defs>
              {[
                'M 585 105 C 615 112, 624 132, 646 164',
                'M 875 278 C 890 322, 890 358, 875 402',
                'M 646 516 C 624 548, 615 568, 585 575',
                'M 315 575 C 285 568, 276 548, 254 516',
                'M 25 402 C 10 358, 10 322, 25 278',
                'M 254 164 C 276 132, 285 112, 315 105',
              ].map((path, index) => (
                <motion.path
                  key={path}
                  d={path}
                  initial={reducedMotion ? false : { pathLength: 0, opacity: 0.35 }}
                  animate={
                    reducedMotion || isInView
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0.35 }
                  }
                  transition={{
                    duration: reducedMotion ? 0 : 0.7,
                    delay: reducedMotion ? 0 : index * 0.12,
                    ease: 'easeInOut',
                  }}
                />
              ))}
              {[
                'M 585 105 C 615 112, 624 132, 646 164',
                'M 875 278 C 890 322, 890 358, 875 402',
                'M 646 516 C 624 548, 615 568, 585 575',
                'M 315 575 C 285 568, 276 548, 254 516',
                'M 25 402 C 10 358, 10 322, 25 278',
                'M 254 164 C 276 132, 285 112, 315 105',
              ].map((path, index) => (
                <motion.path
                  key={`${path}-pulse`}
                  d={path}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="1 20"
                  initial={reducedMotion ? false : { opacity: 0, strokeDashoffset: 0 }}
                  animate={
                    isInView && !reducedMotion
                      ? { opacity: [0, 1, 0], strokeDashoffset: [0, -42] }
                      : { opacity: 0, strokeDashoffset: 0 }
                  }
                  transition={
                    isInView && !reducedMotion
                      ? {
                          duration: 2.4,
                          delay: index * 0.35,
                          ease: 'linear',
                          repeat: Infinity,
                          repeatDelay: 0.6,
                        }
                      : { duration: 0 }
                  }
                />
              ))}
            </svg>

            <div className="pq-consistency__phone-float">
              <motion.img
                className="pq-consistency__phone"
                src={consistencyPhone}
                alt="PQ FIT mobile app showing a member's consistency score and workout history"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.88, y: 26, rotate: -2 }}
                animate={
                  reducedMotion || isInView
                    ? {
                        opacity: 1,
                        scale: 1,
                        y: !reducedMotion && isInView ? [0, -15, 0] : 0,
                        rotate: !reducedMotion && isInView ? [0, 0.45, 0] : 0,
                      }
                    : { opacity: 0, scale: 0.88, y: 26, rotate: -2 }
                }
                transition={
                  !reducedMotion && isInView
                    ? {
                        opacity: { duration: 0.65 },
                        scale: { duration: 0.65 },
                        y: { duration: 4.2, ease: 'easeInOut', repeat: Infinity },
                        rotate: { duration: 4.2, ease: 'easeInOut', repeat: Infinity },
                      }
                    : { duration: 0 }
                }
              />
            </div>

            <StaggerContainer className="pq-consistency__steps">
              {steps.map(({ number, title, description, icon: Icon, position }) => (
                <StaggerItem
                  as="article"
                  className={`pq-consistency__step pq-consistency__step--${position}`}
                  key={number}
                >
                  <div className="pq-consistency__step-icon">
                    <Icon size={23} strokeWidth={2.1} aria-hidden="true" />
                  </div>
                  <div className="pq-consistency__step-copy">
                    <div className="pq-consistency__step-heading">
                      <span className="pq-consistency__step-number">{number}</span>
                      <h3>{title}</h3>
                    </div>
                    <p>{description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ConsistencyLoop
