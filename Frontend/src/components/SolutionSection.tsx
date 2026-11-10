import React from 'react';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Dumbbell, Flame, BarChart3, Users, ChevronRight } from 'lucide-react';
import neonBg from '../assets/images/Neon_background.png';
import smartphoneImg from '../assets/images/smartphone.png';
import smartphoneMobileImg from '../assets/images/smartphone-mobile.png';
import { CountUp, GreenPulse, ScaleIn, StaggerContainer, StaggerItem } from './animations';
import './SolutionSection.css';

export const SolutionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
  const reducedMotion = useReducedMotion() ?? false;
  const featureList = [
    { id: 1, label: 'Track your effort', icon: <Dumbbell className="w-5 h-5 text-[#39F53D]" /> },
    { id: 2, label: 'Build your streak', icon: <Flame className="w-5 h-5 text-[#39F53D]" /> },
    { id: 3, label: 'Visualise your progress', icon: <BarChart3 className="w-5 h-5 text-[#39F53D]" /> },
    { id: 4, label: 'Stay accountable', icon: <Users className="w-5 h-5 text-[#39F53D]" /> },
  ];
  const scoreLevels = [
    { value: 218, color: '#ef4444' },
    { value: 442, color: '#f59e0b' },
    { value: 742, color: '#39f53d' },
  ];

  return (
    <section
      ref={sectionRef}
      id="pq-score"
      className="relative min-h-screen bg-[#050B08] text-[#F5F7F5] overflow-hidden py-16 px-6 lg:px-16 flex items-center justify-center"
    >
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-80 pointer-events-none"
        style={{ backgroundImage: `url(${neonBg})` }}
      />

      {/* Dark Overlay for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B08]/60 via-transparent to-[#050B08]/80 pointer-events-none" />
      <GreenPulse className="pq-solution__ambient-pulse" duration={4.6} />
      <GreenPulse className="pq-solution__ambient-sweep" mode="sweep" duration={9.5} delay={1.1} />

      {/* Main Grid Content */}
      <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

        {/* LEFT COLUMN: Headings & Badges */}
        <motion.div
          className="lg:col-span-4 flex flex-col justify-center space-y-6"
          initial={reducedMotion ? false : { opacity: 0, x: -36 }}
          animate={reducedMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -36 }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Tag / Badge */}
          <div>
            <span className="inline-block px-6 py-3 rounded-full bg-[#15351F] text-[white] text-sm font-semibold tracking-wide border border-[#1E3025]">
              The Solution
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-none font-heading">
            YOUR CONSISTENCY <br />
            HAS A <span className="text-[#39F53D]">PQ SCORE</span>
          </h2>

          {/* Subtitle */}
          <p className="text-[#AAB5AE] text-base md:text-lg max-w-md leading-relaxed">
            Introducing PQ Score - Performance Quotient, a fitness progress score designed to make your consistency visible.
          </p>

          {/* Call to Action Button */}
          <div>
            <motion.button
              whileHover={reducedMotion ? undefined : { scale: 1.055, y: -4 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-[#39F53D] text-[#050B08] font-bold px-6 py-3.5 rounded-full hover:bg-[#D8FFE0] transition-colors shadow-[0_0_20px_rgba(57,245,61,0.4)] cursor-pointer"
            >
              <span>Join The PQ FIT Movement</span>
              <ChevronRight className="w-5 h-5 stroke-[3]" />
            </motion.button>
          </div>

          {/* Level Gauges Container */}
          <div className="pt-6">
            <div className="bg-[#0B1710]/90 backdrop-blur-md border border-[#1E3025] rounded-3xl p-5 inline-flex items-center gap-4 shadow-xl">
              {scoreLevels.map(({ value, color }, index) => (
                <motion.div
                  className="flex flex-col items-center"
                  key={value}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.78 }}
                  animate={
                    reducedMotion || isInView
                      ? {
                          opacity: 1,
                          scale: 1,
                          filter: !reducedMotion
                            && isInView
                            ? [
                                'drop-shadow(0 0 3px rgba(57,245,61,0.12))',
                                'drop-shadow(0 0 9px rgba(57,245,61,0.38))',
                                'drop-shadow(0 0 3px rgba(57,245,61,0.12))',
                              ]
                            : 'none',
                        }
                      : { opacity: 0, scale: 0.78, filter: 'none' }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 160,
                    damping: 16,
                    delay: reducedMotion ? 0 : 0.12 + index * 0.12,
                    filter: {
                      duration: 4.6,
                      ease: 'easeInOut',
                      repeat: isInView && !reducedMotion ? Infinity : 0,
                    },
                  }}
                  whileHover={reducedMotion ? undefined : { scale: 1.08, y: -4 }}
                >
                  <div className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full bg-black/40">
                    <svg
                      className="pointer-events-none absolute inset-0 -rotate-90"
                      viewBox="0 0 64 64"
                      aria-hidden="true"
                    >
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="2"
                      />
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke={color}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="176"
                        initial={reducedMotion ? false : { strokeDashoffset: 176 }}
                        animate={{
                          strokeDashoffset:
                            reducedMotion || isInView ? 176 * (1 - value / 1000) : 176,
                            filter:
                              isInView && !reducedMotion
                                ? [
                                    `drop-shadow(0 0 4px ${color})`,
                                    `drop-shadow(0 0 9px ${color})`,
                                    `drop-shadow(0 0 4px ${color})`,
                                  ]
                                : `drop-shadow(0 0 5px ${color})`,
                          }}
                        transition={{
                          duration: reducedMotion ? 0 : 1.8,
                          delay: reducedMotion ? 0 : 0.3 + index * 0.18,
                          ease: [0.16, 1, 0.3, 1],
                          filter: {
                            duration: 4.6,
                            ease: 'easeInOut',
                            repeat: isInView && !reducedMotion ? Infinity : 0,
                          },
                        }}
                        style={{ filter: `drop-shadow(0 0 5px ${color})` }}
                      />
                    </svg>
                    <span className="text-base font-bold leading-none text-white">
                      <CountUp value={value} />
                    </span>
                    <span className="text-[9px] text-[#AAB5AE]">/1000</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CENTER COLUMN: Hero Phone Showcase */}
        <ScaleIn className="lg:col-span-4 flex justify-center items-center relative my-8 lg:my-0">
          <div className="relative max-w-[340px] md:max-w-[380px] drop-shadow-[0_25px_35px_rgba(0,0,0,0.8)]">
            <picture className="block w-full">
              <source media="(max-width: 700px)" srcSet={smartphoneMobileImg} />
              <img
                src={smartphoneImg}
                alt="PQ FIT App Interface"
                className="w-full h-auto object-contain relative z-10"
              />
            </picture>
          </div>
        </ScaleIn>

        {/* RIGHT COLUMN: Feature Action Cards */}
        <StaggerContainer className="lg:col-span-4 flex flex-col space-y-4 justify-center">
          {featureList.map((item) => (
            <StaggerItem
              key={item.id}
              whileHover={reducedMotion ? undefined : { x: 8, scale: 1.025 }}
              className="group flex items-center justify-between bg-[#0B1710]/80 backdrop-blur-md border border-[#1E3025] hover:border-[#39F53D]/50 rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:translate-x-1 hover:shadow-[0_0_15px_rgba(57,245,61,0.15)]"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-[#15351F] border border-[#1E3025] group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <span className="font-semibold text-[#F5F7F5] text-base md:text-lg">
                  {item.label}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full border border-[#1E3025] flex items-center justify-center group-hover:border-[#39F53D] group-hover:bg-[#39F53D]/10 transition-colors">
                <ChevronRight className="w-4 h-4 text-[#AAB5AE] group-hover:text-[#39F53D]" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
};

export default SolutionSection;
