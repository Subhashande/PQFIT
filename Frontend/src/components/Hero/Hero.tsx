import { useEffect, useRef, type PointerEvent } from 'react'
import {
  animate as animateValue,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { GreenPulse } from '../animations'
import heroAthlete from '../../assets/images/hero-athlete.png'
import heroBackground from '../../assets/images/hero-bg.jpg'
import './Hero.css'

function Hero() {
  const reducedMotion = useReducedMotion() ?? false
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { margin: '-10% 0px', once: false })
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 50, damping: 20, mass: 0.8 })
  const smoothY = useSpring(pointerY, { stiffness: 50, damping: 20, mass: 0.8 })
  const breathing = useMotionValue(0)
  const breathingY = useTransform(breathing, [0, 1], [0, -5])
  const breathingScale = useTransform(breathing, [0, 1], [1, 1.012])
  const athleteY = useTransform(
    [smoothY, breathingY],
    ([pointerOffset, breathOffset]: number[]) => pointerOffset + breathOffset,
  )

  useEffect(() => {
    if (reducedMotion || !isInView) {
      breathing.set(0)
      return
    }

    const controls = animateValue(breathing, [0, 1, 0], {
      duration: 5,
      ease: 'easeInOut',
      repeat: Infinity,
    })

    return () => controls.stop()
  }, [breathing, isInView, reducedMotion])

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 24)
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 12)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      ref={sectionRef}
      className="pq-hero"
      aria-labelledby="pq-hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <img className="pq-hero__background" src={heroBackground} alt="" aria-hidden="true" />
      <GreenPulse className="pq-hero__ambient-pulse" duration={4.2} />
      <GreenPulse className="pq-hero__ambient-sweep" mode="sweep" duration={8.5} />
      <motion.div
        className="pq-hero__energy-orbit"
        aria-hidden="true"
        animate={isInView && !reducedMotion ? { rotate: 360 } : { rotate: 0 }}
        transition={
          isInView && !reducedMotion
            ? { duration: 28, ease: 'linear', repeat: Infinity }
            : { duration: 0 }
        }
      />
      <motion.div
        className="pq-hero__energy-ring"
        aria-hidden="true"
        animate={isInView && !reducedMotion ? { rotate: -360 } : { rotate: 0 }}
        transition={
          isInView && !reducedMotion
            ? { duration: 22, ease: 'linear', repeat: Infinity }
            : { duration: 0 }
        }
      />
      <motion.div
        className="pq-hero__energy-sweep"
        aria-hidden="true"
        animate={
          isInView && !reducedMotion
            ? { rotate: [0, 360], opacity: [0.45, 0.9, 0.45] }
            : { rotate: 0, opacity: 0 }
        }
        transition={
          isInView && !reducedMotion
            ? {
                rotate: { duration: 16, ease: 'linear', repeat: Infinity },
                opacity: { duration: 3.2, ease: 'easeInOut', repeat: Infinity },
              }
            : { duration: 0 }
        }
      />
      <motion.span
        className="pq-hero__energy-node pq-hero__energy-node--one"
        aria-hidden="true"
        animate={
          isInView && !reducedMotion
            ? { opacity: [0.35, 0.9, 0.35], scale: [0.8, 1.15, 0.8] }
            : { opacity: 0.4, scale: 1 }
        }
        transition={
          isInView && !reducedMotion
            ? { duration: 3.8, ease: 'easeInOut', repeat: Infinity }
            : { duration: 0 }
        }
      />
      <motion.span
        className="pq-hero__energy-node pq-hero__energy-node--two"
        aria-hidden="true"
        animate={
          isInView && !reducedMotion
            ? { opacity: [0.2, 0.75, 0.2], scale: [0.75, 1.1, 0.75] }
            : { opacity: 0.3, scale: 1 }
        }
        transition={
          isInView && !reducedMotion
            ? { duration: 4.6, delay: 0.8, ease: 'easeInOut', repeat: Infinity }
            : { duration: 0 }
        }
      />
      <motion.img
        className="pq-hero__athlete"
        src={heroAthlete}
        alt=""
        aria-hidden="true"
        style={{ x: smoothX, y: athleteY, scale: breathingScale, transformOrigin: '50% 82%' }}
      />

      <motion.div
        className="pq-hero__left"
        initial={reducedMotion ? false : { opacity: 0, x: -18 }}
        animate={reducedMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }}
        transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="pq-hero__label">P Q F I T — C O N S I S T E N C Y C L U B</p>

        <h1 id="pq-hero-title" className="pq-hero__title">
          <motion.span
            className="pq-hero__title-line"
            initial={reducedMotion ? false : { y: '110%', opacity: 0 }}
            animate={reducedMotion || isInView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            SHOW UP
          </motion.span>
          <motion.span
            className="pq-hero__title-line pq-hero__title-line--green"
            initial={reducedMotion ? false : { y: '110%', opacity: 0 }}
            animate={reducedMotion || isInView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            LEVEL UP
          </motion.span>
        </h1>

        <motion.p
          className="pq-hero__description"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.3 }}
        >
          Your fitness journey, your performance, your community. Build consistency and make every
          workout count.
        </motion.p>

        <motion.div
          className="pq-hero__actions"
          initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
          animate={
            reducedMotion || isInView
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 16, scale: 0.98 }
          }
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 18,
            delay: reducedMotion ? 0 : 0.42,
          }}
        >
          <motion.a
            className="pq-hero__cta pq-hero__cta--primary"
            href="/"
            whileHover={reducedMotion ? undefined : { y: -3, scale: 1.025 }}
            whileTap={reducedMotion ? undefined : { scale: 0.975 }}
          >
            <span>Join the Club</span>
            <span className="pq-hero__cta-icon pq-hero__cta-icon--dark" aria-hidden="true">
              <ArrowRight size={17} strokeWidth={2.4} />
            </span>
          </motion.a>

          <motion.a
            className="pq-hero__cta pq-hero__cta--secondary"
            href="/"
            whileHover={reducedMotion ? undefined : { y: -3, scale: 1.025 }}
            whileTap={reducedMotion ? undefined : { scale: 0.975 }}
          >
            <span>Explore PQ FIT</span>
            <span className="pq-hero__cta-icon pq-hero__cta-icon--light" aria-hidden="true">
              <ArrowRight size={12} strokeWidth={2.6} />
            </span>
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="pq-hero__right"
        initial={reducedMotion ? false : { opacity: 0, x: 20 }}
        animate={reducedMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
        transition={{
          duration: reducedMotion ? 0 : 0.75,
          ease: [0.22, 1, 0.36, 1],
          delay: reducedMotion ? 0 : 0.18,
        }}
      >
        <div className="pq-hero__right-title">
          <span>STAY</span>
          <span>CONSISTENT.</span>
        </div>
        <p className="pq-hero__right-copy">
          <span>A STRONGER</span>
          <span>VERSION OF YOU</span>
        </p>
      </motion.div>
    </section>
  )
}

export default Hero
