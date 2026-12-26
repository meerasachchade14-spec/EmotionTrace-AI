"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity, AudioLines, Bell, ChevronDown, ChevronRight,
  CircleHelp, Clock3, FileText, LayoutDashboard, Plus,
  ScanFace, Search, Settings2, Sparkles, ArrowUpRight,
  SlidersHorizontal, MoreHorizontal, Command, PanelLeftClose
} from "lucide-react";

const sessions = [
  { id: "ET-0248", name: "Reflection session", type: "Multimodal", date: "Today · 10:42 AM", score: "0.87", tone: "blue" },
  { id: "ET-0247", name: "Voice sample 04", type: "Voice", date: "Yesterday · 4:18 PM", score: "0.92", tone: "sage" },
  { id: "ET-0246", name: "Journal entry", type: "Text", date: "Yesterday · 11:05 AM", score: "0.81", tone: "sand" },
];

const emotions = [
  { name: "Neutral", value: 38, color: "#435CFF" },
  { name: "Joy", value: 27, color: "#9EAD91" },
  { name: "Sadness", value: 18, color: "#C7A17B" },
  { name: "Other signals", value: 17, color: "#D8D5CC" },
];

const chartValues = [38, 48, 42, 61, 54, 72, 58, 68, 51, 65, 45, 56, 72, 61, 76, 62, 70, 54, 66, 59, 74];

export default function Dashboard() {
  const [period, setPeriod] = useState("7 days");
  const [activeSession, setActiveSession] = useState("ET-0248");
  const [activeNav, setActiveNav] = useState("Overview");

  const navItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "New analysis", icon: Plus },
    { name: "Session history", icon: Clock3 },
    { name: "Reports", icon: FileText },
  ];

  return (
    <main className="workspace">
      <aside className="sidebar">
        <Link href="/" className="brand workspace-brand">
          <span className="brand-mark"><Activity size={18} /></span>
          <span>emotiontrace<span className="brand-ai">.ai</span></span>
        </Link>

        <div className="workspace-label">RESEARCH WORKSPACE</div>

        <div className="nav-group">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`side-link ${activeNav === item.name ? "side-link-active" : ""}`}
                onClick={() => {
                  setActiveNav(item.name);
                  if (item.name === "New analysis") {
                    alert("Analysis interface will be connected to the backend in the next development stage.");
                  }
                }}
              >
                <Icon size={17} strokeWidth={1.6} />
                {item.name}
                {item.name === "New analysis" && <span className="side-plus">↗</span>}
              </button>
            );
          })}
        </div>

        <div className="workspace-label tools-label">ANALYSIS TOOLS</div>

        <div className="nav-group">
          <button className="side-link" onClick={() => setActiveNav("Text analysis")}>
            <FileText size={17} /> Text analysis
          </button>
          <button className="side-link" onClick={() => setActiveNav("Voice analysis")}>
            <AudioLines size={17} /> Voice analysis
          </button>
          <button className="side-link" onClick={() => setActiveNav("Visual analysis")}>
            <ScanFace size={17} /> Visual analysis
          </button>
          <button className="side-link" onClick={() => setActiveNav("Fusion analysis")}>
            <Activity size={17} /> Fusion analysis
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-symbol">✳</span>
            <p>Every signal<br />has a story.</p>
            <span className="note-caption">KEEP EXPLORING.</span>
          </div>

          <button className="side-link"><CircleHelp size={17} /> Help & documentation</button>
          <button className="side-link"><Settings2 size={17} /> Preferences</button>

          <div className="profile">
            <div className="avatar">M</div>
            <div className="profile-text">
              <strong>Researcher</strong>
              <span>Personal workspace</span>
            </div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="workspace-header">
          <div className="breadcrumb">
            <span>Workspace</span>
            <ChevronRight size={14} />
            <strong>{activeNav}</strong>
          </div>

          <div className="header-actions">
            <div className="search-box">
              <Search size={15} />
              <span>Search workspace</span>
              <kbd><Command size={11} /> K</kbd>
            </div>
            <button className="icon-button"><Bell size={17} /></button>
            <div className="header-avatar">M</div>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <div className="section-kicker">SATURDAY, 26 DECEMBER 2026 / WORKSPACE 01</div>
              <h1>Good afternoon<span className="welcome-period">.</span></h1>
              <p className="welcome-subtitle">A clearer view of the signals you've been exploring.</p>
            </div>
            <button className="new-analysis-button" onClick={() => alert("Connect this action to your FastAPI analysis endpoint.")}>
              <Plus size={17} /> New analysis
            </button>
          </div>

          <section className="featured-session">
            <div className="featured-top">
              <span className="featured-tag"><span /> LATEST SESSION</span>
              <span className="session-id">ID / ET-0248</span>
            </div>

            <div className="featured-body">
              <div>
                <span className="featured-date">26 DECEMBER 2026 · 10:42 AM</span>
                <h2>Reflection<br /><em>session.</em></h2>
                <p>Multimodal signal exploration across three input sources.</p>
                <button className="featured-link" onClick={() => setActiveSession("ET-0248")}>
                  Explore session <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="featured-visual">
                <svg viewBox="0 0 420 220" fill="none" className="featured-wave">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <path
                      key={i}
                      d={`M 0 ${110 + i * 2}
                        C 75 ${20 + i * 5}, 125 ${200 - i * 3},
                        210 ${100 + i * 2}
                        S 330 ${30 + i * 5}, 420 ${105 + i * 2}`}
                      stroke={i % 3 === 0 ? "#435CFF" : "#A7B2A1"}
                      strokeWidth={i % 3 === 0 ? "1.5" : "0.8"}
                      opacity={0.25 + i * 0.035}
                    />
                  ))}
                </svg>
                <div className="wave-caption">SIGNAL CONVERGENCE / 03 INPUTS</div>
              </div>
            </div>
          </section>

          <div className="section-heading dashboard-section-heading">
            <div>
              <div className="section-kicker">01 — SIGNAL OVERVIEW</div>
              <h2>Patterns, in perspective.</h2>
            </div>
            <button className="period-select" onClick={() => setPeriod(period === "7 days" ? "30 days" : "7 days")}>
              {period} <ChevronDown size={14} />
            </button>
          </div>

          <section className="analytics-grid">
            <div className="panel timeline-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker">EMOTIONAL SIGNALS</span>
                  <h3>Signal activity</h3>
                </div>
                <button className="subtle-icon"><SlidersHorizontal size={16} /></button>
              </div>

              <div className="chart-legend">
                <span><i className="legend-blue" /> Predicted signal intensity</span>
                <span className="chart-unit">RELATIVE SCALE</span>
              </div>

              <div className="line-chart">
                <div className="chart-guides">
                  <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
                </div>
                <svg viewBox="0 0 700 210" preserveAspectRatio="none">
                  {[25, 65, 105, 145, 185].map((y) => (
                    <line key={y} x1="0" y1={y} x2="700" y2={y} stroke="#E7E4DC" strokeDasharray="3 5" />
                  ))}
                  <path
                    d={`M ${chartValues.map((v, i) => `${i * 35} ${190 - v * 1.55}`).join(" L ")} L 700 190 L 0 190 Z`}
                    fill="url(#chartFill)"
                  />
                  <path
                    d={`M ${chartValues.map((v, i) => `${i * 35} ${190 - v * 1.55}`).join(" L ")}`}
                    stroke="#435CFF"
                    strokeWidth="2.5"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                  />
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#435CFF" stopOpacity=".19" />
                      <stop offset="100%" stopColor="#435CFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="chart-xlabels">
                <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
              </div>
            </div>

            <div className="panel distribution-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker">PREDICTION DISTRIBUTION</span>
                  <h3>Signal composition</h3>
                </div>
                <MoreHorizontal size={18} />
              </div>

              <div className="donut-area">
                <div className="donut">
                  <div className="donut-center">
                    <span>03</span>
                    <small>INPUTS</small>
                  </div>
                </div>
              </div>

              <div className="emotion-legend">
                {emotions.map((emotion) => (
                  <div className="emotion-line" key={emotion.name}>
                    <span><i style={{ background: emotion.color }} />{emotion.name}</span>
                    <strong>{emotion.value}%</strong>
                  </div>
                ))}
              </div>
              <p className="chart-disclaimer">Illustrative overview · Not a clinical assessment.</p>
            </div>
          </section>

          <div className="lower-grid">
            <section className="panel sessions-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker">YOUR RESEARCH LOG</span>
                  <h3>Recent sessions</h3>
                </div>
                <button className="view-all" onClick={() => setActiveNav("Session history")}>View all <ArrowUpRight size={14} /></button>
              </div>

              <div className="session-list">
                {sessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => setActiveSession(session.id)}
                    className={`session-row ${activeSession === session.id ? "selected-session" : ""}`}
                  >
                    <span className={`session-icon ${session.tone}`}>
                      {session.type === "Voice" ? <AudioLines size={18} /> : session.type === "Text" ? <FileText size={18} /> : <Activity size={18} />}
                    </span>
                    <span className="session-info">
                      <strong>{session.name}</strong>
                      <small>{session.type} · {session.date}</small>
                    </span>
                    <span className="session-confidence">{session.score}</span>
                    <ChevronRight size={16} className="session-arrow" />
                  </button>
                ))}
              </div>
            </section>

            <section className="panel insights-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker">COMPUTED OBSERVATIONS</span>
                  <h3><Sparkles size={17} /> Signal notes</h3>
                </div>
                <span className="insight-count">01</span>
              </div>
              <div className="insight-content">
                <span className="insight-label">OBSERVATION / 001</span>
                <p>
                  The selected session shows variation between
                  the available modality predictions.
                </p>
                <span className="insight-detail">
                  Review individual signals before interpreting
                  the combined result.
                </span>
              </div>
              <div className="insight-footer">
                <span>AI-GENERATED · REQUIRES REVIEW</span>
                <ArrowUpRight size={16} />
              </div>
            </section>
          </div>

          <footer className="dashboard-footer">
            <span>EMOTIONTRACE AI / RESEARCH INTERFACE</span>
            <span>MODEL OUTPUTS ARE PREDICTIVE, NOT DEFINITIVE.</span>
          </footer>
        </div>
      </section>
    </main>
  );
}