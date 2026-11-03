import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import heroAthlete from '../../assets/images/hero-athlete.png'
import heroBackground from '../../assets/images/hero-bg.jpg'
import './Hero.css'

function Hero() {
  return (
    <section className="pq-hero" aria-labelledby="pq-hero-title">
      <img className="pq-hero__background" src={heroBackground} alt="" aria-hidden="true" />
      <img className="pq-hero__athlete" src={heroAthlete} alt="" aria-hidden="true" />

      <motion.div
        className="pq-hero__left"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <p className="pq-hero__label">P Q F I T — C O N S I S T E N C Y C L U B</p>

        <h1 id="pq-hero-title" className="pq-hero__title">
          <span className="pq-hero__title-line">SHOW UP</span>
          <span className="pq-hero__title-line pq-hero__title-line--green">LEVEL UP</span>
        </h1>

        <p className="pq-hero__description">
          Your fitness journey, your performance, your community. Build consistency and make every
          workout count.
        </p>

        <div className="pq-hero__actions">
          <motion.a
            className="pq-hero__cta pq-hero__cta--primary"
            href="/"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
          >
            <span>Join the Club</span>
            <span className="pq-hero__cta-icon pq-hero__cta-icon--dark" aria-hidden="true">
              <ArrowRight size={17} strokeWidth={2.4} />
            </span>
          </motion.a>

          <motion.a
            className="pq-hero__cta pq-hero__cta--secondary"
            href="/"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
          >
            <span>Explore PQ FIT</span>
            <span className="pq-hero__cta-icon pq-hero__cta-icon--light" aria-hidden="true">
              <ArrowRight size={12} strokeWidth={2.6} />
            </span>
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        className="pq-hero__right"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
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
