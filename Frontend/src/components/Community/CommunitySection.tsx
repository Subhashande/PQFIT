import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Users, Trophy, Calendar, Zap, Share2, ArrowRight } from 'lucide-react';
import modernPqBg from '../../assets/images/Modern_PQ.png';
import progressFeedImg from '../../assets/images/Progress_Feed.png';
import weeklyChallengeImg from '../../assets/images/Weekly_Challenge_P.png';
import intraCityChallengeImg from '../../assets/images/Intra-City-Challenge.png';
import gymLeaderboardImg from '../../assets/images/Gym_Leaderboard_R.png';
import thirtyDayStreakImg from '../../assets/images/30_Day_Streak.png';
import { FadeUp, GreenPulse, StaggerContainer, StaggerItem } from '../animations';
import './CommunitySection.css';

// Little green spark accent doodle as seen in the mockup
const SparkDoodle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`pq-spark-doodle ${className}`}
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M12 2V6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M4.93 4.93L7.76 7.76" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M19.07 4.93L16.24 7.76" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const featureCards = [
  {
    id: 1,
    icon: <Trophy size={20} strokeWidth={2.2} />,
    title: 'Gym-level & regional leaderboards',
  },
  {
    id: 2,
    icon: <Calendar size={20} strokeWidth={2.2} />,
    title: 'Weekly & monthly challenges',
  },
  {
    id: 3,
    icon: <Zap size={20} strokeWidth={2.2} />,
    title: 'Personal milestones & streak celebrations',
  },
  {
    id: 4,
    icon: <Share2 size={20} strokeWidth={2.2} />,
    title: 'A connected network of participating gyms',
  },
];

const memberAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
];

export const CommunitySection: React.FC = () => {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section className="pq-community-section" id="community" aria-labelledby="pq-community-title">
      {/* Background Image Layer (Modern_PQ.png) */}
      <div className="pq-community-bg-layer" aria-hidden="true">
        <img
          src={modernPqBg}
          alt=""
          className="pq-community-bg-img"
          loading="lazy"
        />
        <GreenPulse className="pq-community__ambient-pulse" duration={4.8} />
        <GreenPulse
          className="pq-community__ambient-sweep"
          mode="sweep"
          duration={10}
          delay={1.4}
        />
      </div>

      <div className="pq-community-container">
        {/* ================= 1. LEFT SIDE CONTENT ================= */}
        <FadeUp className="pq-community-content">
          {/* 1A. Community Box (Badge) */}
          <div className="pq-community-badge">
            <Users size={16} strokeWidth={2.4} />
            <span>Community</span>
          </div>

          {/* 1B. Head of "YOUR CONSISTENCY HAS COMPANY." */}
          <h2 id="pq-community-title" className="pq-community-title">
            YOUR CONSISTENCY <br />
            <span>HAS COMPANY.</span>
          </h2>

          {/* 1C. Paragraph Description */}
          <p className="pq-community-description">
            PQ FIT connects members through friendly competition, shared goals, community
            challenges, and gym-level leaderboards, creating an exclusive social media space just for
            gym-bros.
          </p>

          {/* 1D. Gym-Level Feature Cards (2x2 Grid) */}
          <StaggerContainer className="pq-community-features">
            {featureCards.map((card) => (
              <StaggerItem
                key={card.id}
                className="pq-community-feature-card"
                whileHover={reducedMotion ? undefined : { y: -5, scale: 1.035 }}
              >
                <div className="pq-community-feature-icon">{card.icon}</div>
                <p className="pq-community-feature-label">{card.title}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* 1E. Left Bottom Social Proof & CTA */}
          <div className="pq-community-cta-row">
            <motion.a
              href="#join"
              className="pq-community-btn"
              whileHover={reducedMotion ? undefined : { scale: 1.06, y: -4 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            >
              <span>Find Your Fitness Community</span>
              <ArrowRight size={18} strokeWidth={2.4} />
            </motion.a>

            <div className="pq-community-members">
              <div className="pq-community-avatars">
                {memberAvatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Active PQ FIT member ${i + 1}`}
                    className="pq-community-avatar"
                  />
                ))}
              </div>
              <div className="pq-community-members-text">
                <strong>2.5K+</strong>
                <span>Active Members</span>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* ================= 2. BESIDE SHOWCASE (CARDS + PHONE) ================= */}
        <div className="pq-community-showcase">
          {/* 2A. Beside Center-Left: Top Left "Gym Leaderboard" & Bottom Left "Weekly Challenge" */}
          <StaggerContainer className="pq-showcase-col pq-showcase-col--left">
            {/* Top Left: Gym Leaderboard */}
            <StaggerItem
              className="pq-showcase-card pq-card-leaderboard"
              whileHover={reducedMotion ? undefined : { scale: 1.07, y: -6, zIndex: 30 }}
            >
              <SparkDoodle className="pq-spark-doodle--top-left" />
              <img
                src={gymLeaderboardImg}
                alt="Gym Leaderboard Card"
                loading="lazy"
              />
            </StaggerItem>

            {/* Bottom Left: Weekly Challenge */}
            <StaggerItem
              className="pq-showcase-card pq-card-challenge"
              whileHover={reducedMotion ? undefined : { scale: 1.07, y: -6, zIndex: 30 }}
            >
              <img
                src={weeklyChallengeImg}
                alt="Weekly Challenge Card"
                loading="lazy"
              />
            </StaggerItem>
          </StaggerContainer>

          {/* 2B. Beside Place: Center Smartphone with Progress_Feed.png (Transparent Image) */}
          <StaggerContainer className="pq-showcase-col pq-showcase-col--center">
            <StaggerItem
              className="pq-phone-wrapper"
              whileHover={reducedMotion ? undefined : { y: -8, scale: 1.025 }}
            >
              <img
                src={progressFeedImg}
                alt="PQ FIT Progress Feed app screen"
                className="pq-phone-img"
                loading="lazy"
              />
            </StaggerItem>
          </StaggerContainer>

          {/* 2C. Beside Center-Right: Top Right "Intra-City" & Mid Right "30 Day Streak" */}
          <StaggerContainer className="pq-showcase-col pq-showcase-col--right">
            {/* Top Right: Intra-City Challenge */}
            <StaggerItem
              className="pq-showcase-card pq-card-intercity"
              whileHover={reducedMotion ? undefined : { scale: 1.07, y: -6, zIndex: 30 }}
            >
              <img
                src={intraCityChallengeImg}
                alt="Intra-City Challenge in Hyderabad: Gym A versus Gym B"
                loading="lazy"
              />
            </StaggerItem>

            {/* Mid Right: 30 Day Streak */}
            <StaggerItem
              className="pq-showcase-card pq-card-streak"
              whileHover={reducedMotion ? undefined : { scale: 1.07, y: -6, zIndex: 30 }}
            >
              <SparkDoodle className="pq-spark-doodle--top-right" />
              <img
                src={thirtyDayStreakImg}
                alt="30 Day Streak Card"
                loading="lazy"
              />
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
