import { useEffect, useRef } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type HTMLMotionProps,
  type Variants,
} from 'framer-motion'
import type { ReactNode } from 'react'
import './GreenPulse.css'

type MotionTag = 'a' | 'article' | 'div' | 'footer' | 'h2' | 'img' | 'p' | 'section'

const motionElements: Record<MotionTag, React.ElementType> = {
  a: motion.a,
  article: motion.article,
  div: motion.div,
  footer: motion.footer,
  h2: motion.h2,
  img: motion.img,
  p: motion.p,
  section: motion.section,
}

type RevealProps = Omit<
  HTMLMotionProps<'div'>,
  'animate' | 'children' | 'initial' | 'ref' | 'transition' | 'variants' | 'viewport' | 'whileInView'
> & {
  alt?: string
  amount?: number
  as?: MotionTag
  children?: ReactNode
  delay?: number
  duration?: number
  href?: string
  loading?: 'eager' | 'lazy'
  src?: string
}

type RevealPreset = 'fadeUp' | 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'scaleIn'

const createRevealVariants = (
  preset: RevealPreset,
  duration: number,
  delay: number,
  reducedMotion: boolean,
): Variants => {
  const hidden = reducedMotion
    ? { opacity: 1, x: 0, y: 0, scale: 1 }
    : {
      fadeUp: { opacity: 0, y: 32 },
        fadeIn: { opacity: 0 },
      slideInLeft: { opacity: 0, x: -36 },
      slideInRight: { opacity: 0, x: 36 },
      scaleIn: { opacity: 0, y: 16, scale: 0.9 },
      }[preset]

  const visible = reducedMotion
    ? { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0 } }
    : {
        fadeUp: { opacity: 1, y: 0 },
        fadeIn: { opacity: 1 },
        slideInLeft: { opacity: 1, x: 0 },
        slideInRight: { opacity: 1, x: 0 },
        scaleIn: { opacity: 1, scale: 1 },
      }[preset]

  return {
    hidden,
    visible: {
      ...visible,
      transition: {
        duration: reducedMotion ? 0 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: 'easeOut',
      },
    },
  }
}

function useReveal(
  amount: number,
  duration: number,
  delay: number,
  preset: RevealPreset,
) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, amount })
  const reducedMotion = useReducedMotion() ?? false

  return {
    animate: isInView || reducedMotion ? 'visible' : 'hidden',
    initial: reducedMotion ? false : 'hidden',
    ref,
    variants: createRevealVariants(preset, duration, delay, reducedMotion),
  } as const
}

function Reveal({
  amount = 0.2,
  as = 'div',
  children,
  delay = 0,
  duration = 0.6,
  ...props
}: RevealProps & { preset: RevealPreset }) {
  const { preset, ...elementProps } = props
  const { animate, initial, ref, variants } = useReveal(amount, duration, delay, preset)

  const MotionElement = motionElements[as]
  const animatedProps = { ...elementProps, animate, initial, ref, variants }

  return children === undefined ? (
    <MotionElement {...animatedProps} />
  ) : (
    <MotionElement {...animatedProps}>{children}</MotionElement>
  )
}

export function FadeUp(props: RevealProps) {
  return <Reveal {...props} preset="fadeUp" />
}

export function FadeIn(props: RevealProps) {
  return <Reveal {...props} preset="fadeIn" />
}

export function SlideInLeft(props: RevealProps) {
  return <Reveal {...props} preset="slideInLeft" />
}

export function SlideInRight(props: RevealProps) {
  return <Reveal {...props} preset="slideInRight" />
}

export function ScaleIn(props: RevealProps) {
  return <Reveal {...props} preset="scaleIn" />
}

type GreenPulseProps = {
  className: string
  delay?: number
  duration?: number
  mode?: 'pulse' | 'sweep'
}

export function GreenPulse({
  className,
  delay = 0,
  duration = 4,
  mode = 'pulse',
}: GreenPulseProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { margin: '80px 0px', once: false })
  const reducedMotion = useReducedMotion() ?? false

  const animate =
    mode === 'pulse'
      ? reducedMotion
        ? { opacity: 0.18 }
        : isInView
        ? { opacity: [0.12, 0.64, 0.12] }
          : { opacity: 0.12 }
      : reducedMotion || !isInView
        ? { opacity: 0, x: '-120%' }
        : { opacity: [0, 0.5, 0], x: ['-120%', '360%'] }

  const transition =
    reducedMotion || !isInView
      ? { duration: 0 }
      : mode === 'pulse'
        ? { duration, delay, ease: 'easeInOut' as const, repeat: Infinity }
        : {
            duration,
            delay,
            ease: 'easeInOut' as const,
            repeat: Infinity,
            repeatDelay: 1.4,
          }

  return (
    <motion.div
      ref={ref}
      className={`pq-green-${mode} ${className}`}
      aria-hidden="true"
      initial={false}
      animate={animate}
      transition={transition}
    />
  )
}

type StaggerContainerProps = Omit<RevealProps, 'alt' | 'duration' | 'src' | 'loading'> & {
  staggerDelay?: number
}

export function StaggerContainer({
  amount = 0.2,
  as = 'div',
  children,
  delay = 0,
  staggerDelay = 0.12,
  ...props
}: StaggerContainerProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, amount })
  const reducedMotion = useReducedMotion() ?? false
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reducedMotion ? 0 : delay,
        staggerChildren: reducedMotion ? 0 : staggerDelay,
      },
    },
  }

  const MotionElement = motionElements[as]
  const animatedProps = {
    ...props,
    animate: isInView || reducedMotion ? 'visible' : 'hidden',
    initial: reducedMotion ? false : 'hidden',
    ref,
    variants,
  }

  return children === undefined ? (
    <MotionElement {...animatedProps} />
  ) : (
    <MotionElement {...animatedProps}>{children}</MotionElement>
  )
}

type StaggerItemProps = Omit<RevealProps, 'amount' | 'as' | 'delay' | 'src' | 'alt' | 'loading'> & {
  as?: Exclude<MotionTag, 'img'>
  duration?: number
}

export function StaggerItem({
  as = 'div',
  children,
  duration = 0.6,
  ...props
}: StaggerItemProps) {
  const reducedMotion = useReducedMotion() ?? false
  const variants: Variants = {
    hidden: reducedMotion
      ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
      : { opacity: 0, y: 36, scale: 0.92, rotate: 1.2 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: reducedMotion
        ? { duration: 0 }
        : { type: 'spring', stiffness: 150, damping: 19, mass: 0.8, duration },
    },
  }

  const MotionElement = motionElements[as]
  const animatedProps = {
    ...props,
    variants,
  }

  return children === undefined ? (
    <MotionElement {...animatedProps} />
  ) : (
    <MotionElement {...animatedProps}>{children}</MotionElement>
  )
}

type CountUpProps = {
  className?: string
  prefix?: string
  suffix?: string
  value: number
}

export function CountUp({ className, prefix = '', suffix = '', value }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const reducedMotion = useReducedMotion() ?? false
  const count = useMotionValue(reducedMotion ? value : 0)
  const display = useTransform(count, (latest) => `${prefix}${Math.round(latest)}${suffix}`)

  useEffect(() => {
    if (reducedMotion) {
      count.set(value)
      return
    }

    if (!isInView) return

    const controls = animate(count, value, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
    })

    return () => controls.stop()
  }, [count, isInView, reducedMotion, value])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
      <motion.span aria-hidden="true">{display}</motion.span>
    </span>
  )
}
