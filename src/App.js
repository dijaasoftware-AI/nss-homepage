import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import NSSLogo from './assets/nss-logo.svg';
import { getContent } from './content/siteContent';
import { AdminWithAuth } from './admin/AdminPanel';
import './index.css';
import './App.css';

/* ── Animation Variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 32, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.175, 0.885, 0.32, 1.275] } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function AnimWrap({ children, variants = fadeUp, className = '', delay = 0, once = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerWrap({ children, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Floating Doodles ── */
const DOODLES = [
  { emoji: '✏️', top: '14%', left: '3%',  dur: 3.4, delay: 0    },
  { emoji: '⭐', top: '68%', left: '2%',  dur: 4.0, delay: 0.8  },
  { emoji: '📚', top: '16%', right: '3%', dur: 3.2, delay: 0.4  },
  { emoji: '🎨', top: '74%', right: '3%', dur: 4.5, delay: 1.2  },
  { emoji: '💡', top: '44%', left: '1%',  dur: 3.8, delay: 1.5  },
  { emoji: '🎯', top: '88%', left: '22%', dur: 3.3, delay: 0.2  },
  { emoji: '🌟', top: '6%',  left: '40%', dur: 2.8, delay: 0.6  },
  { emoji: '🎮', top: '56%', right: '1%', dur: 3.6, delay: 1.0  },
];

function FloatingDoodle({ emoji, top, left, right, dur = 3.5, delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ position: 'absolute', top, left, right, fontSize: 26, zIndex: 0, pointerEvents: 'none', userSelect: 'none' }}
      animate={{ y: [0, -18, 0], rotate: [-8, 8, -8], scale: [1, 1.18, 1] }}
      transition={{ repeat: Infinity, duration: dur, ease: 'easeInOut', delay }}
    >
      {emoji}
    </motion.div>
  );
}

/* ── Ticker ── */
const TICKER_ITEMS = ['✏️ Learn Through Play', '⭐ Build Confidence', '📚 Screen-Free Fun', '🎯 Future-Ready Skills', '🎨 Every Learning Style', '💡 Creative Learning', '🎮 Interactive Games', '🌈 Nourishing Skills Studio'];

function Ticker() {
  return (
    <div className="ticker-wrap" aria-hidden="true">
      <motion.div
        className="ticker-inner"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span key={i} className="ticker-item">{item}</span>
        ))}
      </motion.div>
    </div>
  );
}

/* ── Counter ── */
function Counter({ end, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ══════════════════════════════════════════════
   1. NAVBAR
══════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Home', 'About', 'Products', 'Solutions', 'Resources', 'Contact'];

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo">
          <img src={NSSLogo} alt="Nourishing Skills Studio" className="navbar-logo-img" />
        </a>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{l}</a>
            </li>
          ))}
        </ul>

        <a href="#products" className="btn-primary navbar-cta" onClick={() => setMenuOpen(false)}>
          Explore Games
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>

        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>
    </motion.nav>
  );
}

/* ══════════════════════════════════════════════
   2. HERO
══════════════════════════════════════════════ */
function Hero({ h }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);

  return (
    <section id="home" className="hero">
      <motion.div className="hero-blob blob-1" animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }} />
      <motion.div className="hero-blob blob-2" animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 1 }} />
      <motion.div className="hero-blob blob-3" animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 2 }} />
      {DOODLES.map((d, i) => <FloatingDoodle key={i} {...d} />)}

      <div className="container hero-grid">
        <motion.div className="hero-content" style={{ y }}>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
            <span className="section-tag">{h.badge}</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
            {h.line1}<br />
            <span>{h.line2}</span><br />
            {h.line3}
          </motion.h1>

          <motion.p className="hero-subtitle" variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.35 }}>
            {h.subtitle}
          </motion.p>

          <motion.div className="hero-checklist" variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.45 }}>
            {h.checks.map(item => (
              <div key={item} className="hero-check">
                <span className="check-icon">✓</span>
                {item}
              </div>
            ))}
          </motion.div>

          <motion.div className="hero-actions" variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.55 }}>
            <a href="#products" className="btn-primary">
              {h.cta1}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="#contact" className="btn-secondary">{h.cta2}</a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          <div className="hero-mosaic">
            <div className="mosaic-card mc-1">
              <div className="mosaic-shape s-circle" style={{ background: '#58C7D8' }} />
            </div>
            <div className="mosaic-card mc-2">
              <div className="mosaic-shape s-blob" style={{ background: '#273C90' }} />
            </div>
            <div className="mosaic-card mc-3 img-card">
              <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=300&q=80" alt="Children learning in classroom" />
            </div>
            <div className="mosaic-card mc-4 img-card">
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=300&q=80" alt="Young learner reading" />
            </div>
            <div className="mosaic-card mc-5">
              <div className="mosaic-shape s-flower" style={{ '--fc': '#FFB7C5' }} />
            </div>
            <div className="mosaic-card mc-6">
              <div className="mosaic-shape s-star" style={{ '--fc': '#FFD54F' }} />
            </div>
            <div className="mosaic-card mc-7">
              <div className="mosaic-shape s-sun" style={{ background: '#F26B2B' }} />
            </div>
            <div className="mosaic-card mc-8 img-card">
              <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=300&q=80" alt="Kids enjoying learning activities" />
            </div>
            <div className="mosaic-card mc-9">
              <div className="mosaic-shape s-asterisk" style={{ '--fc': '#58C7D8' }} />
            </div>
          </div>

          <motion.div
            className="hero-badge sticker-badge"
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            whileHover={{ scale: 1.12, rotate: 0 }}
          >
            <motion.span
              animate={{ rotate: [0, 20, -20, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              style={{ fontSize: 28, display: 'inline-block' }}
            >🎮</motion.span>
            <div>
              <div className="badge-label">Screen-Free</div>
              <div className="badge-sub">Learning Games</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#273C90" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
      </motion.div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   3. TRUST STRIP
══════════════════════════════════════════════ */
function TrustStrip({ stats }) {

  return (
    <section className="trust-strip" id="trust">
      <div className="container">
        <StaggerWrap className="trust-grid">
          {stats.map(s => (
            <motion.div key={s.label} variants={fadeUp} className="trust-card">
              <div className="trust-number">
                <Counter end={s.value} suffix={s.suffix} />
              </div>
              <div className="trust-label">{s.label}</div>
            </motion.div>
          ))}
        </StaggerWrap>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   4. ABOUT
══════════════════════════════════════════════ */
function About() {
  const values = [
    { icon: '🌱', title: 'We Nurture Growth', desc: 'Every interaction is designed to spark curiosity and build confidence.' },
    { icon: '🎨', title: 'We Innovate', desc: 'Educational resources reimagined through creativity and purposeful design.' },
    { icon: '🤝', title: 'We Include Everyone', desc: 'Resources that work for learners, educators, parents, and professionals.' },
    { icon: '🧩', title: 'We Make It Meaningful', desc: 'Screen-free, interactive experiences that create lasting learning connections.' },
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <AnimWrap variants={fadeLeft} className="about-image-wrap">
            <div className="about-image-box">
              <img
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efd?auto=format&fit=crop&w=700&q=80"
                alt="Teacher guiding young learner"
                className="about-img-real"
              />
              <motion.div
                className="about-badge"
                whileHover={{ scale: 1.05 }}
              >
                <div className="ab-icon">💡</div>
                <div>
                  <div className="ab-bold">Mission</div>
                  <div className="ab-text">Meaningful Learning</div>
                </div>
              </motion.div>
              <div className="about-shape as1" />
              <div className="about-shape as2" />
            </div>
          </AnimWrap>

          <div className="about-content">
            <AnimWrap>
              <span className="section-tag">About NSS</span>
            </AnimWrap>
            <AnimWrap delay={0.1}>
              <h2 className="section-title">
                Every Learner Has the<br /><span>Potential to Grow</span>
              </h2>
            </AnimWrap>
            <AnimWrap delay={0.2}>
              <p className="section-subtitle" style={{ marginBottom: 20 }}>
                At Nourishing Skills Studio, we believe that just as nourishing food helps the body thrive,
                meaningful learning experiences nourish the skills that shape confident communicators,
                creative thinkers, problem-solvers, and lifelong learners.
              </p>
              <p className="section-subtitle">
                Our mission: To design innovative games, training aids, and learning resources that make
                skill development interactive, meaningful, and enjoyable for learners, educators, families,
                and organisations.
              </p>
            </AnimWrap>

            <StaggerWrap className="about-values">
              {values.map(v => (
                <motion.div key={v.title} variants={fadeUp} className="value-card">
                  <div className="value-icon">{v.icon}</div>
                  <div>
                    <div className="value-title">{v.title}</div>
                    <div className="value-desc">{v.desc}</div>
                  </div>
                </motion.div>
              ))}
            </StaggerWrap>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   5. WHY NSS
══════════════════════════════════════════════ */
function WhyNSS() {
  const reasons = [
    {
      icon: '🌍',
      title: 'Future-Ready Skills',
      desc: 'Beyond academics — we build communication, collaboration, critical thinking, adaptability, and creativity.',
      color: '#273C90',
    },
    {
      icon: '🎯',
      title: 'Every Learning Style',
      desc: 'Visual, auditory, kinesthetic, or curious — our games celebrate every way a learner thinks.',
      color: '#F26B2B',
    },
    {
      icon: '🗣️',
      title: 'Active Participation',
      desc: 'No passive memorisation. Learners observe, describe, discuss, and grow through real engagement.',
      color: '#58C7D8',
    },
    {
      icon: '💬',
      title: 'Real-Life Communication',
      desc: 'Practice authentic conversations, storytelling, and self-expression in safe, playful contexts.',
      color: '#FFD54F',
    },
    {
      icon: '🏆',
      title: 'Proven Confidence',
      desc: 'Through play and meaningful conversations, learners naturally develop confidence that lasts.',
      color: '#273C90',
    },
    {
      icon: '📚',
      title: 'Accessible Everywhere',
      desc: 'At home, in classrooms, therapy settings, or workplaces — our resources adapt beautifully.',
      color: '#F26B2B',
    },
  ];

  return (
    <section id="solutions" className="why-section">
      <div className="container">
        <div className="why-header" style={{ textAlign: 'center', marginBottom: 64 }}>
          <AnimWrap>
            <span className="section-tag">Why Choose NSS</span>
          </AnimWrap>
          <AnimWrap delay={0.1}>
            <h2 className="section-title section-title-light" style={{ margin: '0 auto 16px' }}>
              Skills That Matter <span>Beyond Examinations</span>
            </h2>
          </AnimWrap>
          <AnimWrap delay={0.2}>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Every Nourishing Skills experience is designed to develop the skills that truly matter
              for a changing world — because when learners actively engage, they remember more, enjoy more, and grow more.
            </p>
          </AnimWrap>
        </div>

        <StaggerWrap className="why-grid">
          {reasons.map(r => (
            <motion.div
              key={r.title}
              variants={fadeUp}
              className="why-card"
              whileHover={{ y: -12, scale: 1.04, rotate: 1.5, boxShadow: '0 28px 64px rgba(39,60,144,0.2)' }}
              transition={{ type: 'spring', stiffness: 380, damping: 18 }}
            >
              <div className="why-icon-wrap" style={{ background: r.color + '18' }}>
                <motion.span
                  className="why-icon"
                  animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: Math.random() * 1.5 }}
                  style={{ display: 'inline-block' }}
                >
                  {r.icon}
                </motion.span>
              </div>
              <h3 className="why-title">{r.title}</h3>
              <p className="why-desc">{r.desc}</p>
              <div className="why-accent" style={{ background: r.color }} />
            </motion.div>
          ))}
        </StaggerWrap>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   6. FEATURED GAMES
══════════════════════════════════════════════ */
function FeaturedGames({ games }) {

  return (
    <section id="products" className="games-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <AnimWrap>
            <span className="section-tag">Featured Games</span>
          </AnimWrap>
          <AnimWrap delay={0.1}>
            <h2 className="section-title" style={{ margin: '0 auto 16px' }}>
              Learning That <span>Feels Like Play</span>
            </h2>
          </AnimWrap>
          <AnimWrap delay={0.2}>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Our games transform learning into experiences children genuinely enjoy.
              Instead of memorising, learners interact, communicate, think, and collaborate.
            </p>
          </AnimWrap>
        </div>

        <div className="games-list">
          {games.map((g, i) => (
            <AnimWrap key={g.id} variants={i % 2 === 0 ? fadeLeft : fadeRight} delay={0.1}>
              <motion.div
                className={`game-card ${i % 2 !== 0 ? 'reversed' : ''}`}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <div className="game-visual" style={{ background: g.bg }}>
                  {/* decorative rotating shape */}
                  <motion.div
                    className="game-shape gs1"
                    style={{ background: g.accent + '35' }}
                    animate={{ rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
                  />
                  <div className="game-shape gs2" style={{ background: g.accent + '25' }} />

                  {/* 2×2 photo collage */}
                  <div className="game-photo-grid">
                    {g.images.map((src, idx) => (
                      <motion.div
                        key={idx}
                        className="game-photo-cell"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + idx * 0.1, duration: 0.5 }}
                      >
                        <img src={src} alt={`${g.title} learning activity ${idx + 1}`} />
                      </motion.div>
                    ))}
                  </div>

                  {/* title badge pinned at bottom */}
                  <div className="game-title-badge" style={{ background: g.accent }}>
                    <span className="game-badge-emoji">{g.emoji}</span>
                    <span className="game-badge-name" style={{ color: g.bg }}>{g.title}</span>
                  </div>
                </div>

                <div className="game-info">
                  <span className="section-tag">{g.tag}</span>
                  <p className="game-tagline" style={{ color: g.bg }}>{g.tagline}</p>
                  <h3 className="game-name">{g.title}</h3>
                  <p className="game-subtitle">{g.subtitle}</p>
                  <p className="game-desc">{g.description}</p>

                  {g.framework && (
                    <div className="game-framework">
                      <span className="fw-label">Framework: </span>{g.framework}
                    </div>
                  )}

                  <div className="skills-label">Builds:</div>
                  <div className="skills-chips">
                    {g.skills.map(s => (
                      <span key={s} className="skill-chip" style={{ borderColor: g.bg + '40', color: g.bg }}>
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="game-perfect">
                    <span className="perfect-icon">✦</span>
                    <strong>Perfect for:</strong> {g.perfect}
                  </div>

                  {g.cta && (
                    <p className="game-cta-quote" style={{ borderLeftColor: g.accent }}>
                      {g.cta}
                    </p>
                  )}

                  <motion.a
                    href="#contact"
                    className="btn-primary"
                    style={{ background: g.bg, marginTop: 24, display: 'inline-flex' }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Learn More
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </motion.a>
                </div>
              </motion.div>
            </AnimWrap>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   6b. SPOT ON! PRODUCT PAGE
══════════════════════════════════════════════ */
const DIFF_ICONS = ['👁️', '🔤', '🔗', '🖼️', '✍️', '💬'];

function SpotOnLanding({ game }) {
  if (!game || !game.differentiators) return null;

  return (
    <div className="product-page">

      {/* ── Philosophy Banner ── */}
      <section className="pp-banner-section" style={{ background: game.bg }}>
        <div className="container">
          <AnimWrap>
            <div className="pp-banner-inner">
              <span className="pp-banner-emoji">🎯</span>
              <div className="pp-banner-quotes">
                <p>Every picture tells a story.</p>
                <p>Every word opens a new world.</p>
                <p>Every conversation builds confidence.</p>
              </div>
            </div>
          </AnimWrap>
          <AnimWrap delay={0.15}>
            <p className="pp-banner-sub">
              Help children discover the joy of learning through play.<br />
              <strong style={{ color: game.accent }}>Observe. Discover. Speak. Grow.</strong>
            </p>
          </AnimWrap>
        </div>
      </section>

      {/* ── Intro + Image Mosaic ── */}
      <section className="pp-intro-section">
        <div className="container">
          <div className="pp-intro-grid">
            <div className="pp-text-col">
              <AnimWrap>
                <span className="section-tag">{game.tag}</span>
              </AnimWrap>
              <AnimWrap delay={0.1}>
                <h2 className="pp-main-title" style={{ color: game.bg }}>
                  {game.title}
                </h2>
                <p className="pp-main-tagline" style={{ color: game.bg }}>{game.tagline}</p>
              </AnimWrap>
              <AnimWrap delay={0.2}>
                <p className="pp-main-desc">{game.subtitle}</p>
                <p className="pp-main-body">{game.description}</p>
              </AnimWrap>
              <AnimWrap delay={0.3}>
                <div className="pp-meta">
                  <div className="pp-meta-item">
                    <span className="pp-meta-label">Framework</span>
                    <span className="pp-meta-val">{game.framework}</span>
                  </div>
                  <div className="pp-meta-item">
                    <span className="pp-meta-label">Perfect for</span>
                    <span className="pp-meta-val">{game.perfect}</span>
                  </div>
                </div>
              </AnimWrap>
              <AnimWrap delay={0.4}>
                <div className="pp-ctas">
                  <motion.a href="#contact" className="btn-primary" style={{ background: game.bg }}
                    whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                    🎯 Get Spot On!
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </motion.a>
                  <motion.a href="#contact" className="btn-secondary" whileHover={{ scale: 1.02 }}>
                    Download Guide
                  </motion.a>
                </div>
              </AnimWrap>
            </div>

            <div className="pp-image-col">
              <div className="pp-image-mosaic">
                {game.images.map((src, i) => (
                  <motion.div
                    key={i}
                    className={`pp-img-cell pp-img-${i}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 + i * 0.12, duration: 0.5 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <img src={src} alt={`${game.title} activity ${i + 1}`} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What Makes It Different ── */}
      <section className="pp-diff-section">
        <div className="container">
          <div className="pp-diff-header">
            <AnimWrap>
              <span className="section-tag">What Makes It Different?</span>
            </AnimWrap>
            <AnimWrap delay={0.1}>
              <h3 className="pp-diff-title">
                Unlike flashcards or worksheets, <span>Spot On!</span> encourages children
                to <span>interact</span> with language — not just memorise it.
              </h3>
            </AnimWrap>
          </div>
          <StaggerWrap className="pp-diff-cards">
            {game.differentiators.map((d, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="pp-diff-card"
                whileHover={{ y: -6, boxShadow: '0 20px 48px rgba(39,60,144,0.14)' }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="pp-diff-icon" style={{
                  background: i % 2 === 0 ? game.bg : game.accent,
                  color: i % 2 === 0 ? '#fff' : game.bg,
                }}>
                  {DIFF_ICONS[i]}
                </div>
                <p className="pp-diff-text">{d}</p>
              </motion.div>
            ))}
          </StaggerWrap>
        </div>
      </section>

      {/* ── Skills Developed ── */}
      <section className="pp-skills-section" style={{ background: game.bg }}>
        <div className="container">
          <div className="pp-skills-inner">
            <AnimWrap>
              <h3 className="section-title section-title-light" style={{ textAlign: 'center', margin: '0 0 12px' }}>
                Skills <span>Developed</span>
              </h3>
              <p className="pp-skills-sub">
                Spot On! supports a wide range of early language and thinking skills.
              </p>
            </AnimWrap>
            <StaggerWrap className="pp-skills-chips">
              {game.skills.map((s, i) => (
                <motion.div
                  key={s}
                  variants={fadeUp}
                  className="pp-skill-chip"
                  style={{ borderColor: game.accent + '70' }}
                  whileHover={{ scale: 1.08, background: game.accent, color: game.bg, borderColor: game.accent }}
                  transition={{ type: 'spring', stiffness: 350 }}
                >
                  {s}
                </motion.div>
              ))}
            </StaggerWrap>
          </div>
        </div>
      </section>

    </div>
  );
}

/* ══════════════════════════════════════════════
   7. WHO WE HELP
══════════════════════════════════════════════ */
function WhoWeHelp() {
  const audience = [
    { icon: '👨‍👩‍👧', title: 'Families', desc: 'Turn everyday moments into meaningful conversations and memorable screen-free experiences.', color: '#FFD54F', textColor: '#1A1A2E' },
    { icon: '🏫', title: 'Schools & Educators', desc: 'Bring active participation, communication, collaboration, and creative thinking into every lesson.', color: '#273C90', textColor: '#ffffff' },
    { icon: '🌐', title: 'ESL & EFL Learning', desc: 'Develop vocabulary, speaking confidence, sentence building, and functional communication naturally through play.', color: '#58C7D8', textColor: '#1A1A2E' },
    { icon: '🗣️', title: 'Speech & Language Support', desc: 'Encourage communication, interaction, expression, and confidence using adaptable conversation prompts.', color: '#273C90', textColor: '#ffffff' },
    { icon: '🧩', title: 'Additional Learning Needs', desc: 'Flexible activities allow learners to participate at their own pace while building communication and social skills.', color: '#F26B2B', textColor: '#ffffff' },
    { icon: '🌍', title: 'Community & Wellbeing', desc: 'Create safe spaces for discussion, reflection, connection, and collaborative learning.', color: '#58C7D8', textColor: '#1A1A2E' },
  ];

  return (
    <section id="resources" className="who-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <AnimWrap>
            <span className="section-tag">Who We Help</span>
          </AnimWrap>
          <AnimWrap delay={0.1}>
            <h2 className="section-title" style={{ margin: '0 auto 16px' }}>
              One System. <span>Many Possibilities.</span>
            </h2>
          </AnimWrap>
          <AnimWrap delay={0.2}>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Our resources adapt to every learning environment — at home, in classrooms,
              therapy settings, or community programmes.
            </p>
          </AnimWrap>
        </div>

        <StaggerWrap className="who-grid">
          {audience.map(a => (
            <motion.div
              key={a.title}
              variants={fadeUp}
              className="who-card"
              style={{ background: a.color, color: a.textColor }}
              whileHover={{ y: -12, scale: 1.05, rotate: -1.5 }}
              transition={{ type: 'spring', stiffness: 380, damping: 16 }}
            >
              <motion.div
                className="who-icon"
                animate={{ y: [0, -6, 0], rotate: [0, 8, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut', delay: Math.random() }}
              >{a.icon}</motion.div>
              <h3 className="who-title">{a.title}</h3>
              <p className="who-desc" style={{ opacity: a.textColor === '#ffffff' ? 0.85 : 0.8 }}>{a.desc}</p>
              <div className="who-divider" style={{ background: a.textColor === '#ffffff' ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.15)' }} />
            </motion.div>
          ))}
        </StaggerWrap>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   8. LEARNING JOURNEY (horizontal timeline)
══════════════════════════════════════════════ */
function LearningJourney() {
  const steps = [
    { num: '01', title: 'Observe & Notice', desc: 'Learners engage their senses by observing, spotting, and noticing the world around them.', color: '#273C90' },
    { num: '02', title: 'Explore & Discover', desc: 'Through play and structured challenges, curiosity is sparked and vocabulary naturally expands.', color: '#58C7D8' },
    { num: '03', title: 'Communicate & Connect', desc: 'Real conversations begin — questions asked, opinions shared, stories told with growing confidence.', color: '#F26B2B' },
    { num: '04', title: 'Create & Collaborate', desc: 'Learners work together, express ideas, and develop critical thinking and creative problem-solving.', color: '#FFD54F' },
    { num: '05', title: 'Grow Confident', desc: 'Skills become second nature. Confident communicators, thinkers, and lifelong learners emerge.', color: '#273C90' },
  ];

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="journey-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <AnimWrap>
            <span className="section-tag">The Learning Journey</span>
          </AnimWrap>
          <AnimWrap delay={0.1}>
            <h2 className="section-title" style={{ margin: '0 auto 16px' }}>
              From Curious to <span>Confident</span>
            </h2>
          </AnimWrap>
        </div>

        <div className="journey-track" ref={ref}>
          <motion.div
            className="journey-line"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
          />
          <div className="journey-steps">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                className="journey-step"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
              >
                <motion.div
                  className="step-dot"
                  style={{ background: s.color }}
                  whileHover={{ scale: 1.2 }}
                >
                  <span>{s.num}</span>
                </motion.div>
                <div className="step-content">
                  <h4 className="step-title" style={{ color: s.color }}>{s.title}</h4>
                  <p className="step-desc">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   9. TESTIMONIALS
══════════════════════════════════════════════ */
function Testimonials({ testimonials }) {

  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive(a => (a + 1) % testimonials.length), 4500);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="testimonials-section">
      <div className="testi-bg-shape" />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <AnimWrap>
            <span className="section-tag">Testimonials</span>
          </AnimWrap>
          <AnimWrap delay={0.1}>
            <h2 className="section-title section-title-light" style={{ margin: '0 auto' }}>
              Voices That <span>Inspire Us</span>
            </h2>
          </AnimWrap>
        </div>

        <div className="testi-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="testi-card"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.45 }}
            >
              <div className="testi-quote-mark">"</div>
              <p className="testi-text">{testimonials[active].quote}</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: testimonials[active].color }}>
                  {testimonials[active].avatar}
                </div>
                <div>
                  <div className="testi-name">{testimonials[active].name}</div>
                  <div className="testi-role">{testimonials[active].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="testi-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testi-dot ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   10. FAQ
══════════════════════════════════════════════ */
function FAQ({ faqs }) {

  const [open, setOpen] = useState(null);

  return (
    <section className="faq-section">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-left">
            <AnimWrap>
              <span className="section-tag">FAQ</span>
            </AnimWrap>
            <AnimWrap delay={0.1}>
              <h2 className="section-title">
                Got <span>Questions?</span><br />We've Got<br />Answers.
              </h2>
            </AnimWrap>
            <AnimWrap delay={0.2}>
              <p className="section-subtitle" style={{ marginBottom: 32 }}>
                Everything you need to know about our games and learning resources.
              </p>
            </AnimWrap>
            <AnimWrap delay={0.3}>
              <a href="#contact" className="btn-primary">Still have questions? Contact Us</a>
            </AnimWrap>
          </div>

          <div className="faq-right">
            {faqs.map((f, i) => (
              <AnimWrap key={i} delay={i * 0.06}>
                <motion.div
                  className={`faq-item ${open === i ? 'open' : ''}`}
                  layout
                >
                  <button
                    className="faq-q"
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                  >
                    <span>{f.q}</span>
                    <motion.span
                      className="faq-chevron"
                      animate={{ rotate: open === i ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {open === i && (
                      <motion.div
                        className="faq-a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimWrap>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   11. CTA BANNER
══════════════════════════════════════════════ */
const CTA_CONFETTI = [
  { bg: '#FFD54F', w: 14, h: 14, top: '8%',  left: '4%',   delay: 0,   dur: 3.5, r: '50%' },
  { bg: '#58C7D8', w: 10, h: 10, top: '18%', right: '6%',  delay: 0.4, dur: 4.0, r: '50%' },
  { bg: '#fff',   w: 18, h: 8,  top: '28%', left: '9%',   delay: 0.9, dur: 3.2, r: '4px' },
  { bg: '#F26B2B', w: 10, h: 10, top: '72%', left: '5%',  delay: 0.3, dur: 4.2, r: '50%' },
  { bg: '#FFD54F', w: 12, h: 12, top: '82%', right: '4%', delay: 0.7, dur: 3.8, r: '50%' },
  { bg: '#58C7D8', w: 8,  h: 20, top: '62%', right: '9%', delay: 1.2, dur: 3.5, r: '4px' },
  { bg: '#fff',   w: 16, h: 7,  top: '42%', left: '2%',   delay: 0.5, dur: 4.5, r: '4px' },
  { bg: '#F26B2B', w: 10, h: 10, top: '92%', left: '28%', delay: 1.0, dur: 3.3, r: '50%' },
  { bg: '#FFD54F', w: 8,  h: 8,  top: '5%',  right: '22%',delay: 0.2, dur: 4.0, r: '2px' },
  { bg: '#fff',   w: 11, h: 11, top: '50%', left: '1%',   delay: 1.3, dur: 3.6, r: '50%' },
];

function CTABanner({ contact }) {
  return (
    <section className="cta-section" id="contact">
      <motion.div
        className="cta-bg-shape cta-s1"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
      />
      <motion.div
        className="cta-bg-shape cta-s2"
        animate={{ rotate: [360, 0] }}
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
      />
      {/* confetti dots */}
      {CTA_CONFETTI.map((c, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          style={{
            position: 'absolute', width: c.w, height: c.h,
            top: c.top, left: c.left, right: c.right,
            background: c.bg, borderRadius: c.r,
            pointerEvents: 'none', opacity: 0.7,
          }}
          animate={{ y: [0, -24, 0], x: [0, 12, -12, 0], rotate: [0, 180, 360], opacity: [0.4, 0.9, 0.4] }}
          transition={{ repeat: Infinity, duration: c.dur, ease: 'easeInOut', delay: c.delay }}
        />
      ))}
      <div className="container">
        <AnimWrap className="cta-inner">
          <span className="section-tag" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>
            Get Started Today
          </span>
          <h2 className="cta-title">
            {contact.ctaHeading1}<br /><span>{contact.ctaHeading2}</span>
          </h2>
          <p className="cta-subtitle">
            {contact.ctaSubtitle.split('\n').map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </p>
          <div className="cta-actions">
            <motion.a
              href={`https://${contact.website}`}
              className="btn-primary btn-pulse"
              style={{ background: '#fff', color: '#273C90' }}
              whileHover={{ scale: 1.08, rotate: -2, boxShadow: '0 16px 48px rgba(0,0,0,0.25)' }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: 'spring', stiffness: 400, damping: 16 }}
            >
              🎮 Explore Games
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </motion.a>
            <motion.a
              href={`mailto:${contact.email}`}
              className="btn-secondary"
              style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#fff' }}
              whileHover={{ background: 'rgba(255,255,255,0.1)', scale: 1.02 }}
            >
              {contact.email}
            </motion.a>
          </div>

          <div className="cta-contact-strip">
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="cta-contact-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .27h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.09a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              {contact.phone}
            </a>
            <a href={`https://${contact.website}`} className="cta-contact-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
              {contact.website}
            </a>
            <a href={`mailto:${contact.email}`} className="cta-contact-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              {contact.email}
            </a>
          </div>
        </AnimWrap>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   12. FOOTER
══════════════════════════════════════════════ */
function Footer() {
  const links = {
    Products: ['Spot On!', 'Chat-A-Champ', 'SkillQuest', 'Creative Workshops'],
    Solutions: ['Families', 'Schools & Educators', 'ESL / EFL', 'Speech & Language', 'Community Programmes'],
    Resources: ['Educator Guides', 'Parent Resources', 'Printable Activities', 'Conversation Starters'],
    Company: ['About NSS', 'Our Mission', 'Contact Us', 'Bulk Orders'],
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={NSSLogo} alt="Nourishing Skills Studio" className="footer-logo-img" />
            </div>
            <p className="footer-tagline">
              Nourishing Skills. Growing Confident Learners.
            </p>
            <p className="footer-bio">
              Interactive learning experiences designed to build communication, creativity, confidence,
              and future-ready skills through play, exploration, and meaningful engagement.
            </p>
            <div className="footer-socials">
              {['📘', '📷', '🐦', '▶️'].map((s, i) => (
                // eslint-disable-next-line jsx-a11y/anchor-is-valid
                <motion.a key={i} href="/" className="social-btn" whileHover={{ y: -3, scale: 1.1 }}>
                  {s}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([cat, items]) => (
            <div key={cat} className="footer-col">
              <h4 className="footer-col-title">{cat}</h4>
              <ul className="footer-col-links">
                {items.map(l => (
                  // eslint-disable-next-line jsx-a11y/anchor-is-valid
                  <li key={l}><a href="/">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2025 Nourishing Skills Studio. All rights reserved.</p>
          <div className="footer-legal">
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <a href="/">Privacy Policy</a>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <a href="/">Terms of Use</a>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <a href="/">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════ */
export default function App() {
  const [content, setContent] = useState(getContent());
  const isAdmin = new URLSearchParams(window.location.search).has('admin');

  if (isAdmin) {
    return <AdminWithAuth content={content} onContentChange={setContent} />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero h={content.hero} />
        <Ticker />
        <TrustStrip stats={content.stats} />
        <About />
        <WhyNSS />
        <FeaturedGames games={content.games} />
        <SpotOnLanding game={content.games[0]} />
        <WhoWeHelp />
        <LearningJourney />
        <Testimonials testimonials={content.testimonials} />
        <FAQ faqs={content.faqs} />
        <CTABanner contact={content.contact} />
      </main>
      <Footer />
    </>
  );
}
