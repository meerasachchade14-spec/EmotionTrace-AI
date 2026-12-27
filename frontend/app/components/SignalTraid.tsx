
"use client";

import { motion, useReducedMotion } from "framer-motion";

const waveHeights = [
  12, 22, 34, 18, 42, 26, 52, 32, 44, 20, 38, 56, 28, 46, 18, 35
];

export default function SignalTriad() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="triad-art">
      <div className="triad-grid" />

      <motion.div
        className="triad-orbit triad-orbit-one"
        animate={reduceMotion ? {} : { rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="triad-orbit triad-orbit-two"
        animate={reduceMotion ? {} : { rotate: -360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="triad-core"
        animate={
          reduceMotion
            ? {}
            : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }
        }
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="core-inner">
          <span>ET</span>
        </div>
      </motion.div>

      <motion.div
        className="triad-signal-card text-signal"
        animate={reduceMotion ? {} : { y: [0, -9, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="signal-index">01 / TEXT</span>
        <div className="text-lines">
          <i />
          <i />
          <i />
          <i />
        </div>
        <span className="signal-caption">Linguistic patterns</span>
      </motion.div>

      <motion.div
        className="triad-signal-card voice-signal"
        animate={reduceMotion ? {} : { y: [0, 9, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="signal-index">02 / VOICE</span>
        <div className="voice-wave">
          {waveHeights.map((height, index) => (
            <motion.i
              key={index}
              style={{ height }}
              animate={
                reduceMotion
                  ? {}
                  : { scaleY: [0.65, 1.2, 0.65] }
              }
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: index * 0.06
              }}
            />
          ))}
        </div>
        <span className="signal-caption">Vocal characteristics</span>
      </motion.div>

      <motion.div
        className="triad-signal-card face-signal"
        animate={reduceMotion ? {} : { y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="signal-index">03 / FACE</span>
        <svg viewBox="0 0 140 130" fill="none" aria-label="Abstract facial landmark illustration">
          <path
            d="M70 13 C39 13 27 39 30 72 C33 99 50 116 70 118 C90 116 107 99 110 72 C113 39 101 13 70 13Z"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity=".7"
          />
          <path d="M45 58 Q57 49 66 59 M75 59 Q86 49 96 58" stroke="currentColor" strokeWidth="1.5" />
          <path d="M70 59 L65 82 L73 85" stroke="currentColor" strokeWidth="1.2" />
          <path d="M53 99 Q70 108 87 99" stroke="currentColor" strokeWidth="1.5" />
          {[45, 66, 75, 96, 53, 87, 70].map((x, i) => (
            <circle
              key={i}
              cx={x}
              cy={[58, 59, 59, 58, 99, 99, 82][i]}
              r="2.3"
              fill="#C17B55"
            />
          ))}
        </svg>
        <span className="signal-caption">Visual expression cues</span>
      </motion.div>

      <span className="triad-coordinate coordinate-top">SIGNAL / 001</span>
      <span className="triad-coordinate coordinate-bottom">MULTIMODAL FUSION</span>
    </div>
  );
}
