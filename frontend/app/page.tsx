
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  BrainCircuit,
  Check,
  ChevronDown,
  Fingerprint,
  Menu,
  ScanFace,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import SignalTriad from "./components/SignalTraid";

const modalities = [
  {
    number: "01",
    title: "Language",
    subtitle: "What is being expressed",
    description:
      "Explore words, context and linguistic patterns to identify sentiment and emotional cues within written communication.",
    detail: "SEMANTIC ANALYSIS",
    icon: BrainCircuit,
    className: "language-card",
    tags: ["Sentiment", "Context", "Keywords"],
  },
  {
    number: "02",
    title: "Voice",
    subtitle: "How it is being expressed",
    description:
      "Examine acoustic characteristics such as pitch, intensity and vocal variation to understand patterns in speech.",
    detail: "ACOUSTIC ANALYSIS",
    icon: AudioLines,
    className: "voice-card",
    tags: ["Pitch", "Prosody", "Intensity"],
  },
  {
    number: "03",
    title: "Expression",
    subtitle: "Visible expressive patterns",
    description:
      "Study visible facial landmarks and expression-related movements as additional signals for multimodal interpretation.",
    detail: "VISUAL ANALYSIS",
    icon: ScanFace,
    className: "expression-card",
    tags: ["Landmarks", "Movement", "Patterns"],
  },
];

const workflow = [
  {
    number: "01",
    title: "Capture",
    description:
      "Provide text, voice or facial-expression input with appropriate consent.",
  },
  {
    number: "02",
    title: "Interpret",
    description:
      "Each modality is processed independently to identify relevant features.",
  },
  {
    number: "03",
    title: "Combine",
    description:
      "Signals are brought together to explore patterns across modalities.",
  },
  {
    number: "04",
    title: "Explore",
    description:
      "Review predicted emotional signals with context and confidence indicators.",
  },
];

const demoContent = {
  text: {
    label: "TEXT ANALYSIS",
    title: "A little more than words.",
    input:
      "I have been working on this for weeks. I really hope everything turns out well.",
    primary: "Hopeful",
    secondary: "Anticipation",
    confidence: "Illustrative",
    note: "Positive language with expressions of expectation and uncertainty.",
  },
  voice: {
    label: "VOICE ANALYSIS",
    title: "Patterns beyond the sentence.",
    input:
      "A sample speech recording would be analysed for pitch, intensity and prosodic variation.",
    primary: "Calm",
    secondary: "Neutral variation",
    confidence: "Illustrative",
    note: "Acoustic features can provide additional context beyond the transcript.",
  },
  face: {
    label: "FACE ANALYSIS",
    title: "Expressions as visual signals.",
    input:
      "A consent-based facial input would be examined for visible landmark and movement patterns.",
    primary: "Neutral",
    secondary: "Subtle variation",
    confidence: "Illustrative",
    note: "Visible expression patterns do not establish a person's true internal emotion.",
  },
};

type DemoTab = keyof typeof demoContent;

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DemoTab>("text");
  const reduce = useReducedMotion();

  const currentDemo = demoContent[activeTab];

  const closeMenu = () => setMobileOpen(false);

  return (
    <main className="site-shell">
      {/* NAVIGATION */}
      <header className="site-header">
        <a href="#" className="brand" aria-label="EmotionTrace AI home">
          <span className="brand-mark">
            <span />
            <span />
            <span />
          </span>

          <span className="brand-name">
            emotiontrace<span>®</span>
          </span>
        </a>

        <nav className={`desktop-nav ${mobileOpen ? "nav-open" : ""}`}>
          <a href="#approach" onClick={closeMenu}>
            Approach
          </a>
          <a href="#modalities" onClick={closeMenu}>
            Modalities
          </a>
          <a href="#process" onClick={closeMenu}>
            Process
          </a>
          <a href="#studio" onClick={closeMenu}>
            Studio
          </a>

          <a
            href="#studio"
            className="mobile-nav-cta"
            onClick={closeMenu}
          >
            Explore the experience <ArrowRight size={15} />
          </a>
        </nav>

        <div className="header-right">
          <span className="header-status">
            <span className="status-dot" />
            MULTIMODAL INTELLIGENCE
          </span>

          <a href="#studio" className="header-cta">
            Explore project <ArrowRight size={15} />
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-left">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            AN EXPLORATION OF HUMAN SIGNALS
            <span className="eyebrow-number">001 — 026</span>
          </div>

          <h1>
            Emotion is
            <br />
            <span className="hero-serif">multi</span>
            <span className="hero-outline">dimensional.</span>
          </h1>

          <p className="hero-description">
            Human expression is never just one thing.
            EmotionTrace explores the relationship between
            language, voice and facial expression through
            multimodal AI.
          </p>

          <div className="hero-actions">
            <a href="#approach" className="button-dark">
              Discover the approach <ArrowRight size={17} />
            </a>

            <a href="#modalities" className="text-link">
              Explore the signals <ArrowDown size={16} />
            </a>
          </div>

          <div className="hero-bottom-meta">
            <div className="hero-meta-item">
              <span className="meta-symbol">T</span>
              <span>TEXT</span>
            </div>

            <span className="meta-divider" />

            <div className="hero-meta-item">
              <AudioLines size={16} />
              <span>VOICE</span>
            </div>

            <span className="meta-divider" />

            <div className="hero-meta-item">
              <ScanFace size={16} />
              <span>FACE</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-art-top">
            <span>THE TRIAD INTERFACE</span>
            <span>FIG. 01 / SIGNAL STUDY</span>
          </div>

          <SignalTriad />

          <div className="hero-art-bottom">
            <span>THREE INPUTS</span>
            <span className="art-bottom-center">
              <span className="status-dot" />
              ONE INTERPRETIVE SPACE
            </span>
            <span>EST. 2026</span>
          </div>
        </div>

        <div className="hero-side-label">
          HUMAN EXPRESSION / MACHINE INTERPRETATION
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section" id="approach">
        <div className="section-kicker">
          <span>01</span>
          <span>THE CENTRAL IDEA</span>
        </div>

        <div className="intro-content">
          <h2>
            One signal is
            <br />
            <span className="serif-muted">never the whole story.</span>
          </h2>

          <div className="intro-right">
            <p>
              A sentence carries meaning. A voice carries acoustic
              information. A face carries visible expressive cues.
              Each offers a different perspective.
            </p>

            <p>
              EmotionTrace brings these perspectives into one
              analytical space, helping explore how different
              signals relate to one another.
            </p>

            <a href="#modalities" className="underlined-link">
              Understand the three modalities <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="intro-bottom-line">
          <span>LANGUAGE</span>
          <span>+</span>
          <span>ACOUSTICS</span>
          <span>+</span>
          <span>VISUAL EXPRESSION</span>
          <span className="intro-result">→ MULTIMODAL INTERPRETATION</span>
        </div>
      </section>

      {/* MODALITIES */}
      <section className="modalities-section" id="modalities">
        <div className="section-heading-row">
          <div>
            <div className="section-kicker light-kicker">
              <span>02</span>
              <span>THREE WAYS TO READ A SIGNAL</span>
            </div>

            <h2>
              Three modalities.
              <br />
              <span className="dark-serif">Different perspectives.</span>
            </h2>
          </div>

          <p className="section-heading-note">
            Each input has its own language.
            <br />
            Each contributes a different layer of context.
          </p>
        </div>

        <div className="modality-grid">
          {modalities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                className={`modality-card ${item.className}`}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
              >
                <div className="modality-card-top">
                  <span>{item.number} / 03</span>
                  <Icon size={19} strokeWidth={1.4} />
                </div>

                <div className="modality-art">
                  {index === 0 && (
                    <div className="language-art">
                      <span className="language-art-small">
                        meaning / context
                      </span>
                      <span className="language-art-word">feel.</span>
                      <span className="language-art-word second-word">
                        sense.
                      </span>
                      <span className="language-art-mark">“</span>
                      <div className="language-art-line" />
                    </div>
                  )}

                  {index === 1 && (
                    <div className="acoustic-art">
                      {Array.from({ length: 35 }, (_, i) => (
                        <motion.span
                          key={i}
                          animate={
                            reduce
                              ? undefined
                              : {
                                  scaleY: [
                                    0.5,
                                    0.8 + Math.abs(Math.sin(i)) * 0.7,
                                    0.5,
                                  ],
                                }
                          }
                          transition={{
                            duration: 1.6 + (i % 5) * 0.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.035,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {index === 2 && (
                    <div className="expression-art">
                      <svg
                        viewBox="0 0 230 210"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M115 14 C58 14 36 57 42 111 C47 159 77 192 115 199 C153 192 183 159 188 111 C194 57 172 14 115 14Z"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M55 86 Q82 67 103 87 M127 87 Q148 67 175 86 M93 145 Q115 158 137 145 M115 21 L115 194 M44 112 L186 112 M65 162 Q115 187 165 162"
                          stroke="currentColor"
                          strokeWidth=".8"
                        />
                        {Array.from({ length: 26 }, (_, i) => (
                          <circle
                            key={i}
                            cx={52 + ((i * 37) % 125)}
                            cy={29 + ((i * 53) % 155)}
                            r="1.7"
                            fill="currentColor"
                          />
                        ))}
                      </svg>
                    </div>
                  )}
                </div>

                <div className="modality-card-content">
                  <span className="modality-detail">{item.detail}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.subtitle}</h4>
                  <p>{item.description}</p>

                  <div className="modality-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="modality-card-footer">
                  <span>EXPLORE MODALITY</span>
                  <ArrowRight size={17} />
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="modality-footnote">
          <span>01 — 03</span>
          <span>
            INPUTS ARE ANALYSED AS DISTINCT SOURCES BEFORE FUSION.
          </span>
        </div>
      </section>

      {/* FUSION SECTION */}
      <section className="fusion-section">
        <div className="fusion-left">
          <div className="section-kicker">
            <span>03</span>
            <span>THE FUSION LAYER</span>
          </div>

          <h2>
            Separate
            <br />
            signals.
            <br />
            <span className="serif-muted">Shared context.</span>
          </h2>

          <p>
            Multimodal analysis makes it possible to examine
            relationships between different sources of information
            rather than relying on a single input.
          </p>

          <div className="fusion-stat-line">
            <div>
              <strong>03</strong>
              <span>INPUT CHANNELS</span>
            </div>
            <div>
              <strong>01</strong>
              <span>FUSION SPACE</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>INTERPRETATIONS</span>
            </div>
          </div>
        </div>

        <div className="fusion-visual">
          <div className="fusion-visual-label">
            <span>CONCEPTUAL MODEL</span>
            <span>FIG. 02</span>
          </div>

          <div className="fusion-orbit-stage">
            <motion.div
              className="fusion-ring ring-a"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{
                duration: 36,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="fusion-ring ring-b"
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{
                duration: 48,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="fusion-ring ring-c"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{
                duration: 58,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <div className="fusion-node node-text">
              <span>T</span>
              <small>TEXT</small>
            </div>

            <div className="fusion-node node-voice">
              <AudioLines size={20} />
              <small>VOICE</small>
            </div>

            <div className="fusion-node node-face">
              <ScanFace size={20} />
              <small>FACE</small>
            </div>

            <motion.div
              className="fusion-center"
              animate={
                reduce
                  ? undefined
                  : { scale: [1, 1.06, 1] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles size={25} />
              <span>FUSION</span>
              <small>AI LAYER</small>
            </motion.div>
          </div>

          <div className="fusion-visual-footer">
            <span>INPUT → FEATURE EXTRACTION</span>
            <ArrowRight size={15} />
            <span>COMBINED INTERPRETATION</span>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process-section" id="process">
        <div className="section-kicker">
          <span>04</span>
          <span>FROM INPUT TO INSIGHT</span>
        </div>

        <div className="process-heading">
          <h2>
            A considered
            <br />
            <span className="serif-muted">sequence of analysis.</span>
          </h2>

          <p>
            The system follows a structured process to turn
            multiple inputs into an interpretable analytical view.
          </p>
        </div>

        <div className="process-list">
          {workflow.map((item, index) => (
            <motion.div
              className="process-row"
              key={item.number}
              initial={reduce ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <span className="process-number">{item.number}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span className="process-arrow">
                <ArrowRight size={19} />
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE STUDIO */}
      <section className="studio-section" id="studio">
        <div className="studio-header">
          <div>
            <div className="section-kicker light-kicker">
              <span>05</span>
              <span>THE INTERPRETATION STUDIO</span>
            </div>

            <h2>
              A closer look
              <br />
              <span className="studio-serif">at the signals.</span>
            </h2>
          </div>

          <p>
            A conceptual preview of how each modality can contribute
            to an analytical interpretation.
          </p>
        </div>

        <div className="studio-window">
          <div className="studio-window-top">
            <div className="studio-window-brand">
              <span className="studio-window-symbol">∴</span>
              <span>EMOTIONTRACE / ANALYSIS VIEW</span>
            </div>

            <div className="studio-window-status">
              <span className="status-dot" />
              CONCEPT PREVIEW
            </div>
          </div>

          <div className="studio-workspace">
            <aside className="studio-sidebar">
              <span className="studio-sidebar-label">INPUT TYPE</span>

              <button
                className={`studio-tab ${activeTab === "text" ? "active" : ""}`}
                onClick={() => setActiveTab("text")}
              >
                <span className="tab-icon">T</span>
                <span>Text</span>
                {activeTab === "text" && <span className="tab-active-dot" />}
              </button>

              <button
                className={`studio-tab ${activeTab === "voice" ? "active" : ""}`}
                onClick={() => setActiveTab("voice")}
              >
                <AudioLines size={17} />
                <span>Voice</span>
                {activeTab === "voice" && <span className="tab-active-dot" />}
              </button>

              <button
                className={`studio-tab ${activeTab === "face" ? "active" : ""}`}
                onClick={() => setActiveTab("face")}
              >
                <ScanFace size={17} />
                <span>Face</span>
                {activeTab === "face" && <span className="tab-active-dot" />}
              </button>

              <div className="studio-sidebar-bottom">
                <span>MODEL</span>
                <strong>EMOTIONTRACE AI</strong>
                <span>ILLUSTRATIVE INTERFACE</span>
              </div>
            </aside>

            <div className="studio-main">
              <motion.div
                className="studio-analysis"
                key={activeTab}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <div className="analysis-topline">
                  <span>{currentDemo.label}</span>
                  <span>ANALYSIS / 00{activeTab === "text" ? "1" : activeTab === "voice" ? "2" : "3"}</span>
                </div>

                <h3>{currentDemo.title}</h3>

                <div className="analysis-input">
                  <span className="analysis-input-label">
                    INPUT SAMPLE
                  </span>
                  <p>{currentDemo.input}</p>
                </div>

                <div className="analysis-result">
                  <div className="result-heading">
                    <span>PREDICTED SIGNALS</span>
                    <span className="result-indicator">
                      <span className="status-dot" />
                      {currentDemo.confidence.toUpperCase()}
                    </span>
                  </div>

                  <div className="result-primary">
                    <span>Primary signal</span>
                    <strong>{currentDemo.primary}</strong>
                  </div>

                  <div className="result-secondary">
                    <span>Additional cue</span>
                    <strong>{currentDemo.secondary}</strong>
                  </div>

                  <div className="result-note">
                    <Sparkles size={16} />
                    <p>{currentDemo.note}</p>
                  </div>
                </div>
              </motion.div>

              <div className="studio-preview-side">
                <div className="preview-side-heading">
                  <span>MODALITY MAP</span>
                  <span>LIVE VIEW</span>
                </div>

                <div className="preview-map">
                  <div className="preview-map-ring preview-ring-one" />
                  <div className="preview-map-ring preview-ring-two" />

                  <div className="preview-map-core">
                    <span>∴</span>
                  </div>

                  <div className="preview-map-node preview-node-a">T</div>
                  <div className="preview-map-node preview-node-b">
                    <AudioLines size={17} />
                  </div>
                  <div className="preview-map-node preview-node-c">
                    <ScanFace size={17} />
                  </div>
                </div>

                <div className="preview-legend">
                  <span><i className="legend-dot legend-text" /> Text</span>
                  <span><i className="legend-dot legend-voice" /> Voice</span>
                  <span><i className="legend-dot legend-face" /> Face</span>
                </div>

                <div className="preview-note">
                  <ShieldCheck size={17} />
                  <span>
                    Interpretation is contextual, not definitive.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="studio-window-footer">
            <span>EMOTIONTRACE AI — CONCEPTUAL INTERFACE</span>
            <span>NOT A DIAGNOSTIC TOOL</span>
          </div>
        </div>
      </section>

      {/* RESPONSIBLE AI */}
      <section className="ethics-section">
        <div className="ethics-symbol">
          <Fingerprint size={43} strokeWidth={1} />
          <span>06 / RESPONSIBILITY</span>
        </div>

        <div className="ethics-content">
          <h2>
            Technology should
            <br />
            <span className="serif-muted">interpret with care.</span>
          </h2>

          <p>
            Emotion is complex, personal and influenced by context.
            Signals from text, voice and facial expression can support
            analysis, but they cannot reveal someone's internal state
            with certainty.
          </p>

          <div className="ethics-principles">
            <div>
              <ShieldCheck size={19} />
              <span>Consent-led inputs</span>
            </div>
            <div>
              <Fingerprint size={19} />
              <span>Privacy-aware design</span>
            </div>
            <div>
              <Check size={19} />
              <span>Contextual interpretation</span>
            </div>
          </div>
        </div>

        <div className="ethics-side-note">
          <span>OUR PRINCIPLE</span>
          <p>
            An AI prediction is an analytical signal, not a fact
            about a person.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand-block">
            <a href="#" className="brand footer-brand">
              <span className="brand-mark">
                <span />
                <span />
                <span />
              </span>

              <span className="brand-name">
                emotiontrace<span>®</span>
              </span>
            </a>

            <p>
              Reading the relationship
              <br />
              between human signals.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <span className="footer-column-title">EXPLORE</span>
              <a href="#approach">Approach</a>
              <a href="#modalities">Modalities</a>
              <a href="#process">Process</a>
              <a href="#studio">Studio</a>
            </div>

            <div>
              <span className="footer-column-title">THE PROJECT</span>
              <span>Multimodal AI</span>
              <span>Emotion Analysis</span>
              <span>Responsible AI</span>
            </div>
          </div>

          <a href="#top" className="back-to-top">
            BACK TO TOP <ArrowRight size={15} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 EMOTIONTRACE AI</span>
          <span>TEXT · VOICE · FACE</span>
          <span>BUILT TO EXPLORE HUMAN SIGNALS.</span>
        </div>
      </footer>
    </main>
  );
}
