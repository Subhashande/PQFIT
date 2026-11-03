import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import challengeVisual from '../../assets/images/challenge-visual.jpeg'
import './Challenge.css'

const statistics = [
  { value: '70%', label: 'Start strong' },
  { value: 'ONLY 10%', label: 'Stay consistent' },
  { value: 'CONSISTENCY', label: 'Creates real results' },
]

function Challenge() {
  return (
    <section className="pq-challenge" id="pq-challenge" aria-labelledby="pq-challenge-title">
      <div className="pq-challenge__inner">
        <img className="pq-challenge__visual" src={challengeVisual} alt="" aria-hidden="true" />

        <motion.div
          className="pq-challenge__content"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="pq-challenge__label">T H E C H A L L E N G E</p>

          <h2 id="pq-challenge-title" className="pq-challenge__title">
            <span className="pq-challenge__title-line">STARTING IS EASY.</span>
            <span className="pq-challenge__title-line">STAYING CONSISTENT</span>
            <span className="pq-challenge__title-line">
              IS <span className="pq-challenge__accent">HARD.</span>
            </span>
          </h2>

          <p className="pq-challenge__description">
            <span className="pq-challenge__description-line">Motivation comes and goes.</span>
            <span className="pq-challenge__description-line">
              Consistency is what moves you forward.
            </span>
          </p>

          {/* `#pq-score` is the anchor reserved for the next section. */}
          <motion.a
            className="pq-challenge__cta"
            href="#pq-score"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
          >
            <span>See the Difference</span>
            <span className="pq-challenge__cta-icon" aria-hidden="true">
              <ChevronRight size={18} strokeWidth={1.5} />
            </span>
          </motion.a>

          <div className="pq-challenge__rule" aria-hidden="true" />

          <div className="pq-challenge__stats">
            {statistics.map((stat) => (
              <div className="pq-challenge__stat" key={stat.value}>
                <p className="pq-challenge__stat-value">{stat.value}</p>
                <p className="pq-challenge__stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Challenge
