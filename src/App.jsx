import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Instagram, Menu, X, Clapperboard,
  Camera, Lightbulb, GraduationCap, Play, Sparkles
} from 'lucide-react'
import Orb from './Orb.jsx'

const reveal = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: .8, ease: [0.22, 1, 0.36, 1] }
  }
}

const workAreas = [
  {
    number: '01',
    title: 'Content creation',
    detail: 'Ideas shaped into engaging digital stories.',
    icon: <Camera />
  },
  {
    number: '02',
    title: 'Production',
    detail: 'Creative work guided from concept to execution.',
    icon: <Clapperboard />
  },
  {
    number: '03',
    title: 'Creative thinking',
    detail: 'Fresh perspectives, thoughtful concepts and collaboration.',
    icon: <Lightbulb />
  },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  const links = [
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Creative', '#creative'],
    ['What I do', '#focus'],
    ['Contact', '#contact']
  ]

  return (
    <main className="site-main">

      {/* FULL WEBSITE BACKGROUND VIDEO */}
      <video
        className="site-video-background"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source
          src="/videos/sanath-camera.mp4"
          type="video/mp4"
        />
      </video>

      {/* DARK CINEMATIC OVERLAY */}
      <div className="site-video-overlay" />

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVIGATION */}
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          SANATH M<span>.</span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-grid" />

        <div className="hero-copy">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="availability"
          >
            <span className="availability-dot" />
            <span className="availability-line" />
            MANGALURU, INDIA
          </motion.div>

          <motion.div
            className="hero-name-wrap"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: .08 }}
          >
            <div className="name-kicker">HELLO, I'M</div>

            <motion.div
              className="name-3d"
              animate={{
                y: [0, -8, 0],
                rotateX: [0, 2, 0],
                rotateY: [-3, 3, -3]
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span className="name-depth" aria-hidden="true">
                SANATH M
              </span>
              <span className="name-front">SANATH M</span>
            </motion.div>

            <motion.div
              className="hero-role"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: .55, duration: .8 }}
            >
              <span className="role-line" />
              <span>CONTENT CREATOR</span>
              <i>·</i>
              <span>PRODUCTION HEAD</span>
            </motion.div>
          </motion.div>

          <motion.p
            className="hero-description"
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: .65 }}
          >
            BBA student, content creator and production enthusiast
            shaping ideas into stories that connect.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: .78 }}
          >
            <a className="button button-gold" href="#experience">
              Explore my journey <ArrowUpRight size={17} />
            </a>

            <a
              className="round-link"
              href="https://www.instagram.com/sanathhhm/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
          </motion.div>

          <div className="hero-bottomline">
            <span>STORYTELLING</span>
            <b>✳</b>
            <span>CONTENT</span>
            <b>✳</b>
            <span>PRODUCTION</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="hero-image-backdrop" />

          <motion.div
            className="portrait-shell"
            initial={{ opacity: 0, y: 35, rotate: 3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.1, delay: .15 }}
          >
            <img
              src="/sanath-portrait.jpeg"
              alt="Sanath wearing a black suit"
              className="hero-portrait"
            />

            <div className="image-shade" />

            <div className="image-caption">
              <span>CREATIVE MIND · MANGALURU</span>
              <strong>SANATH M.</strong>
            </div>
          </motion.div>

          <div className="orb-holder">
            <Orb />
          </div>

          <div className="floating-stamp">
            <Sparkles size={15} />
            <span>CREATIVE<br />ENERGY</span>
          </div>

          <div className="image-index">01 — 04</div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span className="scroll-line" />
          SCROLL TO EXPLORE
          <ArrowDown size={13} />
        </a>
      </section>

      {/* TICKER */}
      <div className="ticker" aria-label="Creative interests">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              CONTENT WITH PURPOSE <b>✳</b>
              STORIES THAT CONNECT <b>✳</b>
              IDEAS IN MOTION <b>✳</b>
              CREATIVE PRODUCTION <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="about section-pad" id="about">
        <div className="section-kicker">
          <span>01</span> / THE INTRODUCTION
        </div>

        <div className="about-layout">
          <motion.div
            className="about-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>
              Curious by<br />
              nature. <em>Creative</em><br />
              <em>by choice.</em>
            </h2>
          </motion.div>

          <motion.div
            className="about-copy"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <span className="quote-mark">“</span>

            <p className="about-lead">
              I enjoy turning a thought into something people can see,
              feel and remember.
            </p>

            <p className="body-copy">
              I'm a second-year BBA student at St. Aloysius College,
              Mangaluru, building my path through content creation and
              production. I’m interested in how creative ideas and
              business thinking come together to make meaningful work.
            </p>

            <div className="education-card">
              <div className="education-icon">
                <GraduationCap />
              </div>

              <div>
                <span>EDUCATION</span>
                <strong>Bachelor of Business Administration</strong>
                <small>
                  2nd Year · St. Aloysius College, Mangaluru
                </small>
              </div>

              <ArrowUpRight className="education-arrow" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience section-pad" id="experience">
        <div className="section-kicker">
          <span>02</span> / THE EXPERIENCE
        </div>

        <div className="section-title-row">
          <h2>Learning by <em>doing.</em></h2>
          <p className="body-copy">
            Growing through hands-on creative work, collaboration
            and new perspectives.
          </p>
        </div>

        <div className="experience-grid">
          <motion.article
            className="experience-card Wizdom.Ed"
            whileHover={{ y: -9 }}
            transition={{ duration: .3 }}
          >
            <div className="experience-card-bg">W</div>

            <div className="card-top">
              <span>PART-TIME · MANGALURU</span>
              <Camera />
            </div>

            <div className="card-content">
              <span className="card-label">
                EDUCATION & DIGITAL CONTENT
              </span>
              <h3>Wizdom.Ed</h3>
              <h4>Content Creator</h4>
              <p>
                Creating digital content in an education-focused
                environment, helping information connect with its audience.
              </p>
            </div>

            <div className="card-bottom">
              <span>01 / EXPERIENCE</span>
              <span className="card-symbol">↗</span>
            </div>
          </motion.article>

          <motion.article
            className="experience-card social"
            whileHover={{ y: -9 }}
            transition={{ duration: .3 }}
          >
            <div className="experience-card-bg">SH</div>

            <div className="card-top">
              <span>CREATIVE TEAM</span>
              <Clapperboard />
            </div>

            <div className="card-content">
              <span className="card-label">
                CONTENT & PRODUCTION
              </span>
              <h3>Social House</h3>
              <h4>Content Creator & Production Head</h4>
              <p>
                Contributing to content creation and production,
                helping bring creative concepts together through
                planning and execution.
              </p>
            </div>

            <div className="card-bottom">
              <a
                href="https://socialhousein.framer.website/"
                target="_blank"
                rel="noreferrer"
              >
                VISIT SOCIAL HOUSE <ArrowUpRight size={14} />
              </a>
              <span className="card-symbol">02</span>
            </div>
          </motion.article>
        </div>
      </section>

      {/* CREATIVE INTERESTS */}
      <section className="visual-lab section-pad" id="creative">
        <div className="section-kicker">
          <span>03</span> / CREATIVE INTERESTS
        </div>

        <div className="section-title-row">
          <h2>
            Ideas worth<br />
            <em>bringing to life.</em>
          </h2>

          <p className="body-copy">
            A glimpse into the creative formats and visual worlds that
            inspire me. A dedicated showcase of published work can be
            added here as projects become available.
          </p>
        </div>

        <div className="visual-grid">
          <motion.article
            className="visual-tile tile-film"
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: .3 }}
          >
            <div className="tile-art film-art">
              <div className="film-frame">
                <span>FRAME 001</span>
                <Play fill="currentColor" />
                <small>STORY IN MOTION</small>
              </div>
              <i className="film-glow" />
            </div>

            <div className="tile-meta">
              <span>01 / STORYTELLING</span>
              <strong>Short-form content</strong>
            </div>
          </motion.article>

          <motion.article
            className="visual-tile tile-brand"
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: .3 }}
          >
            <div className="tile-art brand-art">
              <div className="brand-orbit brand-orbit-one" />
              <div className="brand-orbit brand-orbit-two" />
              <div className="brand-monogram">
                S<span>.</span>
              </div>
              <span className="brand-caption">
                IDEA / IDENTITY / IMPACT
              </span>
            </div>

            <div className="tile-meta">
              <span>02 / VISUAL THINKING</span>
              <strong>Brand & visual concepts</strong>
            </div>
          </motion.article>

          <motion.article
            className="visual-tile tile-production"
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: .3 }}
          >
            <div className="tile-art production-art">
              <div className="production-crosshair" />
              <div className="production-disc">
                <Clapperboard size={40} />
              </div>
              <span className="production-label">
                PLAN · CREATE · PRODUCE
              </span>
            </div>

            <div className="tile-meta">
              <span>03 / PRODUCTION</span>
              <strong>Behind the scenes</strong>
            </div>
          </motion.article>
        </div>

        <p className="small-note">
          These are visual representations of creative interests,
          not published client projects or portfolio claims.
        </p>
      </section>

      {/* WHAT I DO */}
      <section className="focus section-pad" id="focus">
        <div className="section-kicker">
          <span>04</span> / THE CREATIVE SIDE
        </div>

        <div className="section-title-row">
          <h2>
            What I bring<br />
            <em>to the table.</em>
          </h2>

          <p className="body-copy">
            A growing mix of interests that shapes how I approach
            every idea and collaboration.
          </p>
        </div>

        <div className="focus-list">
          {workAreas.map(item => (
            <motion.div
              className="focus-row"
              key={item.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
            >
              <span className="focus-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <span className="focus-icon">{item.icon}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATEMENT */}
      <section className="statement">
        <div className="statement-glow" />
        <span className="eyebrow">A THOUGHT I CREATE BY</span>
        <p>
          Make it meaningful.<br />
          <em>Make it memorable.</em>
        </p>
        <span className="statement-rule" />
      </section>

      {/* CONTACT */}
      <footer className="contact section-pad" id="contact">
        <div className="section-kicker">
          <span>05</span> / THE NEXT CHAPTER
        </div>

        <div className="contact-layout">
          <div>
            <p className="eyebrow">HAVE A PROJECT OR AN IDEA?</p>
            <h2>
              Let's make<br />
              <em>something matter.</em>
            </h2>
          </div>

          <div className="contact-right">
            <p className="body-copy">
              Open to creative conversations, collaborations
              and new opportunities.
            </p>

            <a
              className="contact-button"
              href="https://www.instagram.com/sanathhhm/"
              target="_blank"
              rel="noreferrer"
            >
              Connect on Instagram <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="wordmark" href="#home">
            SANATH<span>.</span>
          </a>

          <div className="social-links">
            <a
              href="https://www.instagram.com/sanathhhm/"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={15} /> @sanathhhm
            </a>

            <a
              href="https://www.instagram.com/social_house.in/"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={15} /> @social_house.in
            </a>
          </div>

          <span className="copyright">
            © 2026 SANATH M. · MANGALURU
          </span>
        </div>
      </footer>
    </main>
  )
}
