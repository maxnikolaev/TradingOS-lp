import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import AuroraBackground from "./components/AuroraBackground";
import demoVideo from "../i/25april.mp4";

const valueBullets = [
  "Nodes to strategy to run, without jumping across ten disconnected tools.",
  "Backtest range, trades, and equity curve in one synchronized workspace.",
  "Inspect any trade with IN/OUT/SL highlights directly on the chart.",
];

const videoCallouts = [
  "Node flow to strategy graph",
  "Docked instrument and backtest chart",
  "Range blur selection + run",
  "Trade table synced with price + equity",
];

const thesisCards = [
  {
    title: "Who it's for",
    text: "Systematic traders and quant practitioners who need control and auditability, not a pile of disconnected tools.",
  },
  {
    title: "What works now",
    text: "Visual node flow, docked chart, ranged backtesting, trade table, and IN/OUT/SL highlighting directly on charts.",
  },
  {
    title: "Where it goes next",
    text: "Agentic Layer: architect, builder, and analyst agents with deterministic risk and execution under human-in-the-loop control.",
  },
];

function App() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
          return;
        }
        video.pause();
      },
      { threshold: 0.45 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const watchDemo = (event) => {
    event.preventDefault();
    const video = videoRef.current;
    if (!video) return;
    video.scrollIntoView({ behavior: "smooth", block: "center" });
    video.play().catch(() => {});
  };

  const riseIn = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.35 },
    transition: { duration: reduceMotion ? 0 : 0.55, ease: "easeOut" },
  };

  return (
    <AuroraBackground>
      <main className="page-root">
        <section className="hero-grid" aria-label="TradingOS intro">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
          >
            <p className="eyebrow">TradingOS // Visual Strategy Operating System</p>
            <h1>Build, Backtest, Execute — in one visual loop.</h1>
            <p className="sub">
              TradingOS turns strategy building from screenshot chaos into a
              controlled workflow with chart-native backtesting, synchronized trade
              analytics, and transparent logic.
            </p>

            <ul className="value-list">
              {valueBullets.map((item) => (
                <li key={item}>
                  <span className="dot" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="cta-row">
              <a
                className="btn btn-primary"
                href="mailto:team@tradingos.ai?subject=TradingOS%20Early%20Access"
              >
                Get Early Access
              </a>
              <a className="btn btn-secondary" href="#demo" onClick={watchDemo}>
                Watch Product Demo
              </a>
            </div>
          </motion.div>

          <motion.figure id="demo" className="video-shell" {...riseIn}>
            <video
              ref={videoRef}
              className="video-frame"
              src={demoVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="TradingOS product workflow demo"
            />

            <div className="callouts" aria-hidden="true">
              {videoCallouts.map((callout, index) => (
                <span key={callout} className={`callout callout-${index + 1}`}>
                  {callout}
                </span>
              ))}
            </div>
          </motion.figure>
        </section>

        <motion.section className="thesis-grid" aria-label="Product thesis" {...riseIn}>
          {thesisCards.map((card) => (
            <article key={card.title} className="thesis-card">
              <h2>{card.title}</h2>
              <p>{card.text}</p>
            </article>
          ))}
        </motion.section>

        <p className="strategy-line">
          First reliability and risk control, then autonomy.
        </p>
      </main>
    </AuroraBackground>
  );
}

export default App;

