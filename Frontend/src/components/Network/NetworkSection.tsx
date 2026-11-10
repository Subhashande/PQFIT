import { useRef } from 'react';
import React from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Leaf, User, Users, BarChart3, Share2, ArrowRight } from 'lucide-react';
import networkInfographicImg from '../../assets/images/PQ FIT Network Infographic.png';
import { StaggerContainer, StaggerItem } from '../animations';
import './NetworkSection.css';

const featureList = [
  {
    id: 1,
    icon: <User size={20} strokeWidth={2.2} />,
    line1: 'Personal',
    line2: 'Consistency',
  },
  {
    id: 2,
    icon: <Users size={20} strokeWidth={2.2} />,
    line1: 'Expert',
    line2: 'Coaching',
  },
  {
    id: 3,
    icon: <BarChart3 size={20} strokeWidth={2.2} />,
    line1: 'Gym',
    line2: 'Growth',
  },
  {
    id: 4,
    icon: <Share2 size={20} strokeWidth={2.2} />,
    line1: 'Connected',
    line2: 'Communities',
  },
];

export const NetworkSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section ref={sectionRef} className="pq-network-section" id="network" aria-labelledby="pq-network-title">
      <div className="pq-network-container">
        {/* ================= LEFT COLUMN: CONTENT ================= */}
        <motion.div
          className="pq-net-content"
          initial={reducedMotion ? false : { opacity: 0, x: -36 }}
          animate={reducedMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -36 }}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Badge */}
          <div className="pq-net-badge">
            <Leaf size={16} strokeWidth={2.4} />
            <span>The Vision</span>
          </div>

          {/* Heading */}
          <h2 id="pq-network-title" className="pq-net-title">
            ONE PLATFORM <br />
            FOR <span>EVERY GYM NEED.</span>
          </h2>

          {/* Subtitle */}
          <p className="pq-net-subtitle">
            From one workout to a network of stronger communities.
          </p>

          {/* Description */}
          <p className="pq-net-description">
            Members build consistency, trainers guide progress, and gym owners grow stronger
            businesses — all connected on one platform.
          </p>

          {/* 4 Feature Items */}
          <StaggerContainer className="pq-net-features">
            {featureList.map((item) => (
              <StaggerItem
                key={item.id}
                className="pq-net-feature-item"
                whileHover={reducedMotion ? undefined : { y: -5, scale: 1.04 }}
              >
                <div className="pq-net-feature-icon">{item.icon}</div>
                <p className="pq-net-feature-text">
                  {item.line1} <br />
                  {item.line2}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Tagline & CTA */}
          <div className="pq-net-footer">
            <div className="pq-net-tagline">
              <div className="pq-net-tagline-bar" />
              <div className="pq-net-tagline-text">
                Not just another fitness app.
                <strong>A consistency network.</strong>
              </div>
            </div>

            <motion.a
              href="#bring-gym"
              className="pq-net-cta"
              whileHover={reducedMotion ? undefined : { scale: 1.06, y: -4 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            >
              <span>Bring Your Gym to PQ FIT</span>
              <ArrowRight size={18} strokeWidth={2.4} />
            </motion.a>
          </div>
        </motion.div>

        {/* ================= RIGHT COLUMN: COMPLETE NETWORK DIAGRAM ================= */}
        <div className="pq-net-visual-space">
          <motion.div
            className="pq-net-diagram"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 24 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.92, y: 24 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="pq-net-energy-sweep"
              aria-hidden="true"
              animate={
                isInView && !reducedMotion
                  ? { x: ['-140%', '390%'], opacity: [0, 0.8, 0] }
                  : { x: '-140%', opacity: 0 }
              }
              transition={
                isInView && !reducedMotion
                  ? {
                      duration: 7.5,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      repeatDelay: 2.5,
                    }
                  : { duration: 0 }
              }
            />
            <svg className="pq-net-connections" viewBox="0 0 100 100" aria-hidden="true">
              {[
                'M 63 39 C 63 33, 63 28, 63 23',
                'M 56 50 C 53 50, 50 50, 46 50',
                'M 70 50 C 74 50, 78 50, 82 50',
              ].map((path, index) => (
                <g key={path}>
                  <motion.path
                    d={path}
                    className="pq-net-connection-base"
                    initial={reducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: reducedMotion || isInView ? 1 : 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 1.1,
                      delay: reducedMotion ? 0 : 0.3 + index * 0.2,
                      ease: 'easeInOut',
                    }}
                  />
                  <motion.path
                    d={path}
                    className="pq-net-connection-pulse"
                    initial={reducedMotion ? false : { opacity: 0, strokeDashoffset: 0 }}
                    animate={
                      isInView && !reducedMotion
                        ? { opacity: [0, 1, 0], strokeDashoffset: [0, -18] }
                        : { opacity: 0, strokeDashoffset: 0 }
                    }
                    transition={
                      isInView && !reducedMotion
                        ? {
                            duration: 1.8,
                            delay: index * 0.55,
                            ease: 'linear',
                            repeat: Infinity,
                            repeatDelay: 0.35,
                          }
                        : { duration: 0 }
                    }
                  />
                </g>
              ))}
              {[
                { cx: 63, cy: 39 },
                { cx: 56, cy: 50 },
                { cx: 70, cy: 50 },
                { cx: 63, cy: 23 },
                { cx: 46, cy: 50 },
                { cx: 82, cy: 50 },
              ].map(({ cx, cy }, index) => (
                <motion.circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r="0.8"
                  className="pq-net-connection-node"
                  initial={reducedMotion ? false : { scale: 0.7, opacity: 0.45 }}
                  animate={
                    isInView && !reducedMotion
                      ? {
                          scale: [0.8, 1.35, 0.8],
                          opacity: [0.5, 1, 0.5],
                          filter: [
                            'drop-shadow(0 0 2px rgba(34,232,58,0.35))',
                            'drop-shadow(0 0 7px rgba(34,232,58,0.95))',
                            'drop-shadow(0 0 2px rgba(34,232,58,0.35))',
                          ],
                        }
                      : {
                          scale: 1,
                          opacity: reducedMotion ? 0.9 : 0,
                          filter: 'drop-shadow(0 0 3px rgba(34,232,58,0.65))',
                        }
                  }
                  transition={
                    isInView && !reducedMotion
                      ? {
                          duration: 1.7,
                          delay: index * 0.16,
                          ease: 'easeInOut',
                          repeat: Infinity,
                          filter: {
                            duration: 1.7,
                            ease: 'easeInOut',
                            repeat: Infinity,
                          },
                        }
                      : { duration: 0 }
                  }
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
              ))}
            </svg>
            <img
              src={networkInfographicImg}
              alt="PQ FIT Network Infographic"
              className="pq-net-diagram-img"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NetworkSection;
