import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import logoMark from '../../assets/images/logo-mark.png';
import { GreenPulse, StaggerContainer, StaggerItem } from '../animations';
import './Footer.css';

// Crisp, lightweight social icons exactly matching the circular outline design
const YoutubeIcon: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const FacebookIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon: React.FC = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export const Footer: React.FC = () => {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <StaggerContainer as="footer" className="pq-footer-section" role="contentinfo">
      <GreenPulse className="pq-footer__ambient-pulse" duration={5} />
      <div className="pq-footer-container">
        {/* ================= MAIN 5-COLUMN FOOTER ================= */}
        <StaggerContainer className="pq-footer-main" staggerDelay={0.08}>
          {/* Column 1: Brand Info, Socials & Contact Us */}
          <StaggerItem className="pq-footer-brand-col">
            <motion.a
              href="/"
              className="pq-footer-logo-link"
              aria-label="PQ FIT Home"
              whileHover={reducedMotion ? undefined : { y: -3, scale: 1.04 }}
            >
              <img src={logoMark} alt="" className="pq-footer-logo-mark" />
              <span className="pq-footer-wordmark">
                PQ<span>FIT</span>
              </span>
            </motion.a>

            <p className="pq-footer-tagline">Consistancy Club</p>

            <div className="pq-footer-socials">
              <motion.a href="#youtube" className="pq-footer-social-btn" aria-label="YouTube" whileHover={reducedMotion ? undefined : { y: -4, scale: 1.12 }}>
                <YoutubeIcon />
              </motion.a>
              <motion.a href="#facebook" className="pq-footer-social-btn" aria-label="Facebook" whileHover={reducedMotion ? undefined : { y: -4, scale: 1.12 }}>
                <FacebookIcon />
              </motion.a>
              <motion.a href="#instagram" className="pq-footer-social-btn" aria-label="Instagram" whileHover={reducedMotion ? undefined : { y: -4, scale: 1.12 }}>
                <InstagramIcon />
              </motion.a>
              <motion.a href="#linkedin" className="pq-footer-social-btn" aria-label="LinkedIn" whileHover={reducedMotion ? undefined : { y: -4, scale: 1.12 }}>
                <LinkedinIcon />
              </motion.a>
            </div>

            <motion.a
              href="#contact"
              className="pq-footer-contact-btn"
              whileHover={reducedMotion ? undefined : { y: -4, scale: 1.06 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            >
              Contact Us
            </motion.a>
          </StaggerItem>

          {/* Column 2: Company */}
          <StaggerItem className="pq-footer-col">
            <h4 className="pq-footer-col-title">Company</h4>
            <ul className="pq-footer-col-list">
              <li>
                <motion.a href="#changelog" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  Changelog
                </motion.a>
              </li>
              <li>
                <motion.a href="#pricing" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  Pricing
                </motion.a>
              </li>
              <li>
                <motion.a href="#about" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  About
                </motion.a>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 3: Company */}
          <StaggerItem className="pq-footer-col">
            <h4 className="pq-footer-col-title">Company</h4>
            <ul className="pq-footer-col-list">
              <li>
                <motion.a href="#changelog" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  Changelog
                </motion.a>
              </li>
              <li>
                <motion.a href="#pricing" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  Pricing
                </motion.a>
              </li>
              <li>
                <motion.a href="#about" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  About
                </motion.a>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 4: Legal */}
          <StaggerItem className="pq-footer-col">
            <h4 className="pq-footer-col-title">Legal</h4>
            <ul className="pq-footer-col-list">
              <li>
                <motion.a href="#privacy" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  Privacy Policy
                </motion.a>
              </li>
              <li>
                <motion.a href="#terms" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  Terms & Conditions
                </motion.a>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 5: Resources */}
          <StaggerItem className="pq-footer-col">
            <h4 className="pq-footer-col-title">Resources</h4>
            <ul className="pq-footer-col-list">
              <li>
                <motion.a href="#docs" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  Docs
                </motion.a>
              </li>
              <li>
                <motion.a href="#status" className="pq-footer-link" whileHover={reducedMotion ? undefined : { x: 5 }}>
                  System Status
                </motion.a>
              </li>
            </ul>
          </StaggerItem>
        </StaggerContainer>

        {/* ================= BOTTOM SUB-FOOTER ================= */}
        <motion.div
          className="pq-footer-bottom"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.25 }}
        >
          <div className="pq-footer-bottom-links">
            <a href="#contact" className="pq-footer-bottom-link">
              Contact
            </a>
            <a href="#privacy" className="pq-footer-bottom-link">
              Privacy Policy
            </a>
            <a href="#terms" className="pq-footer-bottom-link">
              Terms of Use
            </a>
          </div>

          <p className="pq-footer-copyright">© 2026, ALL RIGHT RESERVED</p>
        </motion.div>
      </div>
    </StaggerContainer>
  );
};

export default Footer;
