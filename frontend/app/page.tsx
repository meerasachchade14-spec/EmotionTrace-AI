"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  ScanFace,
  TextCursorInput,
  MoveUpRight,
  Activity,
} from "lucide-react";

const signals = [
  { number: "01", title: "Language", detail: "Text-based emotion signals", icon: TextCursorInput },
  { number: "02", title: "Acoustics", detail: "Voice and speech patterns", icon: AudioLines },
  { number: "03", title: "Expression", detail: "Visual expression patterns", icon: ScanFace },
];

export default function Home() {
  return (
    <main className="landing">
      <nav className="nav">
        <Link href="/" className="brand">
          <span className="brand-mark"><Activity size={19} /></span>
          <span>emotiontrace<span className="brand-ai">.ai</span></span>
        </Link>

        <div className="nav-links">
          <a href="#approach">Approach</a>
          <a href="#signals">The signals</a>
          <a href="#about">About</a>
        </div>

        <Link href="/dashboard" className="nav-cta">
          Open workspace <MoveUpRight size={15} />
        </Link>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="eyebrow"
          >
            <span className="eyebrow-dot" />
            MULTIMODAL EMOTION INTELLIGENCE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Not everything
            <br />
            we feel is
            <br />
            <em>said out loud.</em>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            A different way to explore human expression.
            Three modalities, connected through intelligent
            analysis, revealing patterns beyond words.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link href="/dashboard" className="primary-button">
              Enter the workspace <ArrowRight size={17} />
            </Link>
            <a href="#approach" className="text-button">
              Discover the approach <ArrowDown size={15} />
            </a>
          </motion.div>

          <div className="hero-footnote">
            <span>01 / 03</span>
            <span className="footnote-line" />
            <span>LANGUAGE · VOICE · EXPRESSION</span>
          </div>
        </div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1 }}
        >
          <div className="art-topline">
            <span>FIG. 001</span>
            <span>THE HUMAN SIGNAL</span>
          </div>

          <div className="signal-art">
            <div className="signal-orbit orbit-one" />
            <div className="signal-orbit orbit-two" />
            <div className="signal-orbit orbit-three" />

            <svg
              viewBox="0 0 600 540"
              className="signal-svg"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {Array.from({ length: 19 }).map((_, i) => (
                <path
                  key={i}
                  d={`M ${-20 + i * 4} ${270 + i * 5}
                    C 130 ${30 + i * 12},
                    250 ${520 - i * 9},
                    370 ${250 + i * 3}
                    S 520 ${60 + i * 12},
                    630 ${280 + i * 5}`}
                  stroke={i % 4 === 0 ? "#4056EF" : "#A8A89F"}
                  strokeWidth={i % 4 === 0 ? "1.8" : "0.8"}
                  opacity={0.25 + (i % 5) * 0.1}
                />
              ))}
              <circle cx="300" cy="270" r="105" stroke="#435CFF" strokeWidth="1" opacity=".45" />
              <circle cx="300" cy="270" r="76" stroke="#435CFF" strokeWidth="1" strokeDasharray="3 7" />
              <circle cx="300" cy="270" r="6" fill="#435CFF" />
            </svg>

            <div className="signal-label label-top">
              <span className="label-index">01</span>
              <span>TEXT SIGNAL</span>
            </div>
            <div className="signal-label label-right">
              <span className="label-index">02</span>
              <span>VOICE SIGNAL</span>
            </div>
            <div className="signal-label label-bottom">
              <span className="label-index">03</span>
              <span>VISUAL SIGNAL</span>
            </div>

            <div className="art-center">
              <Activity size={28} strokeWidth={1.2} />
              <span>TRACE<br />THE SIGNAL</span>
            </div>
          </div>

          <div className="art-bottomline">
            <span>FIGURE A — SIGNAL CONVERGENCE</span>
            <span>EST. 2026</span>
          </div>
        </motion.div>
      </section>

      <section className="ticker">
        <span>OBSERVE</span><i>✳</i>
        <span>INTERPRET</span><i>✳</i>
        <span>COMPARE</span><i>✳</i>
        <span>UNDERSTAND</span><i>✳</i>
        <span>OBSERVE</span>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="section-kicker">01 — THE APPROACH</div>

        <div className="approach-grid">
          <h2>
            Beyond the
            <br />
            <em>obvious.</em>
          </h2>
          <div className="approach-text">
            <p>
              Human expression is complex. A sentence carries meaning.
              A voice carries acoustic patterns. A face carries visible
              expressions. EmotionTrace studies these signals separately
              and together.
            </p>
            <p className="muted">
              The result is an analytical view of predicted emotional
              signals — not a definitive reading of someone's inner state.
            </p>
          </div>
        </div>
      </section>

      <section className="signals-section section-pad" id="signals">
        <div className="section-heading">
          <div>
            <div className="section-kicker">02 — THREE INPUTS</div>
            <h2>One connected picture.</h2>
          </div>
          <span className="section-aside">THE MODALITY SYSTEM / 001—003</span>
        </div>

        <div className="signal-list">
          {signals.map((signal) => {
            const Icon = signal.icon;
            return (
              <div className="signal-row" key={signal.number}>
                <span className="signal-number">{signal.number}</span>
                <Icon className="signal-row-icon" size={25} strokeWidth={1.4} />
                <div className="signal-row-title">{signal.title}</div>
                <div className="signal-row-detail">{signal.detail}</div>
                <ArrowRight className="signal-row-arrow" size={19} />
              </div>
            );
          })}
        </div>
      </section>

      <section className="statement section-pad" id="about">
        <div className="statement-mark">“</div>
        <p>
          The interesting part isn't just what each signal says.
          It's where they <em>meet, differ, and evolve.</em>
        </p>
        <span>THE EMOTIONTRACE PRINCIPLE</span>
      </section>

      <footer className="footer">
        <Link href="/" className="brand">
          <span className="brand-mark"><Activity size={18} /></span>
          emotiontrace<span className="brand-ai">.ai</span>
        </Link>
        <span>AN EXPLORATION OF HUMAN SIGNALS.</span>
        <Link href="/dashboard">Enter workspace ↗</Link>
      </footer>
    </main>
  );
}