import React, { useState, useEffect, useRef, useCallback } from "react";

/*
  HEROES OF THE QUADRO REVOLUTION — Personality Test Activation (Prototype)
  ------------------------------------------------------------------------
  RECONSTRUCTED build. Visual identity locked to the pitch deck:
    Science  / QUANTA  red    #E80A0A
    Tech     / BYTE    blue   #0F2EEC
    Emotion  / AURA    gold   #F3B00E
    Change   / FLUX    white  #FFF2E5
    Base: near-black #050507, capsule-shape signature, cinematic glow.

  NOTE FOR PRODUCTION
   - Hero avatars here are CSS / SVG-built placeholders that capture each
     team's light & energy. In production, drop the real avatar artwork from
     the deck into the <Avatar> slots (swap the SVG layer for an <img>).
   - Fonts: deck uses Draine Monten (display) + Einer Grotesk (body); both
     licensed. Here we approximate with a tight geometric system stack.
     In production, @font-face the licensed woff2 files.
   - The share card is composited on a <canvas> and downloads instantly —
     no server-side AI generation needed.

  This file is self-contained: no external CSS, no extra dependencies
  beyond react / react-dom.
*/

/* ----------------------------- TEAM DATA ----------------------------- */
const TEAMS = {
  QUANTA: {
    key: "QUANTA",
    hero: "Hero of Science",
    name: "Quanta",
    color: "#E80A0A",
    glow: "rgba(232,10,10,0.55)",
    soft: "rgba(232,10,10,0.16)",
    side: "right",
    video: "/heroes/science.mp4",
    portrait: "/heroes/quanta-portrait.webp",
    nameTop: "30%",
    trait: "The Inventor-Mind",
    line: "Knows the innovation.",
    desc:
      "You lead with the mind. Where others see a wall, you see a problem waiting to be understood. Quanta is driven by curiosity and precision — the relentless pursuit of how and why. In the Quadro Revolution, you turn the unknown into the proven.",
    why: [
      "You trust evidence over instinct and ask the question behind the question.",
      "You're energized by understanding a system, not just using it.",
      "You bring the rigor that makes every bold idea defensible.",
    ],
  },
  BYTE: {
    key: "BYTE",
    hero: "Hero of Technology",
    name: "Byte",
    color: "#0F2EEC",
    glow: "rgba(15,46,236,0.55)",
    soft: "rgba(15,46,236,0.16)",
    side: "left",
    video: "/heroes/technology.mp4",
    portrait: "/heroes/byte-portrait.webp",
    nameTop: "22%",
    trait: "The Engineer of Tomorrow",
    line: "Unlocks the future.",
    desc:
      "You build the bridge between what is and what could be. Byte sees tools where others see obstacles, and turns possibility into something people can actually hold. In the Quadro Revolution, you make the future usable today.",
    why: [
      "You instinctively reach for the smarter, faster way to do a thing.",
      "You're excited by what new tools make newly possible.",
      "You turn abstract progress into something real people can use.",
    ],
  },
  AURA: {
    key: "AURA",
    hero: "Hero of Emotion",
    name: "Aura",
    color: "#F3B00E",
    glow: "rgba(243,176,14,0.55)",
    soft: "rgba(243,176,14,0.16)",
    side: "right",
    video: "/heroes/emotion.mp4",
    portrait: "/heroes/aura-portrait.webp",
    nameTop: "28%",
    trait: "The Lightbearer",
    line: "Inspires the team.",
    desc:
      "You lead with the heart. Aura understands that no revolution moves without people who believe in it — and you are the one who makes them believe. You read the room, lift the room, and carry the human truth at the center of the science.",
    why: [
      "You notice how people feel and you move to lift them.",
      "You give a project its meaning, not just its momentum.",
      "You're the reason a team stays a team when the work gets hard.",
    ],
  },
  FLUX: {
    key: "FLUX",
    hero: "Hero of Change",
    name: "Flux",
    color: "#FFF2E5",
    glow: "rgba(255,242,229,0.55)",
    soft: "rgba(255,242,229,0.14)",
    side: "left",
    video: "/heroes/change.mp4",
    portrait: "/heroes/flux-portrait.webp",
    nameTop: "52%",
    trait: "The Revolution-Leader",
    line: "Leads the revolution.",
    desc:
      "You are the force that refuses to leave things as they are. Flux sees the version of the world that should exist and walks toward it before anyone else is ready. In the Quadro Revolution, you are the one who turns four forces into one movement.",
    why: [
      "You're restless with the status quo and energized by what's next.",
      "You make the first move so others can follow.",
      "You turn a good idea into a change people actually live.",
    ],
  },
};

const ORDER = ["QUANTA", "BYTE", "AURA", "FLUX"];

/* ----------------------------- QUIZ ----------------------------- */
const QUESTIONS = [
  {
    q: "It's Monday morning and you have 30 free minutes before the day kicks in. You...",
    a: [
      { t: "QUANTA", label: "Go through the background material for today's session." },
      { t: "AURA",   label: "Drop a message to a colleague you haven't caught up with in a while." },
      { t: "BYTE",   label: "Tidy your workspace, close the dead tabs, and map out the day." },
      { t: "FLUX",   label: "Spend it imagining what you'd redesign if you could start from scratch." },
    ],
  },
  {
    q: "The strategy your team has spent months on isn't landing. Your first reaction?",
    a: [
      { t: "AURA",   label: "I want to hear from the people on the receiving end. What are they actually feeling?" },
      { t: "FLUX",   label: "Honestly, I think we've been answering the wrong question from the start." },
      { t: "QUANTA", label: "We don't touch anything until we understand why it's not working." },
      { t: "BYTE",   label: "Something in the process is broken. Let me trace it back to where it went wrong." },
    ],
  },
  {
    q: "You're presenting to a senior audience. What's going through your head?",
    a: [
      { t: "BYTE",   label: "Is the logic airtight? Will they be able to follow the thread?" },
      { t: "AURA",   label: "Are people in this room actually engaged, or just sitting through it?" },
      { t: "QUANTA", label: "Can I defend every claim if someone pushes back?" },
      { t: "FLUX",   label: "Am I saying something they haven't heard before?" },
    ],
  },
  {
    q: "A colleague is struggling and falling behind. How do you show up?",
    a: [
      { t: "QUANTA", label: "I try to understand what's actually blocking them before offering anything." },
      { t: "AURA",   label: "I check in on how they're doing as a person before I say a word about the work." },
      { t: "BYTE",   label: "I look for something practical that makes the load lighter." },
      { t: "FLUX",   label: "I push them to drop what's not working and try a different approach entirely." },
    ],
  },
  {
    q: "The project is behind and the team needs a win. You...",
    a: [
      { t: "FLUX",   label: "Suggest cutting scope and relaunching with something bolder and more focused." },
      { t: "BYTE",   label: "Identify the one task with the highest impact and get it done." },
      { t: "AURA",   label: "Take a read of the room first \u2014 sometimes the real problem is morale." },
      { t: "QUANTA", label: "Find the one thing we can actually prove is working and build on it." },
    ],
  },
  {
    q: "What does a genuinely good day at work feel like?",
    a: [
      { t: "AURA",   label: "A conversation that left someone more confident or clearer than before." },
      { t: "QUANTA", label: "I spent most of it inside a problem that was genuinely complicated." },
      { t: "FLUX",   label: "I moved something forward that had been stuck for too long." },
      { t: "BYTE",   label: "I got into a flow state and the thing I built actually works." },
    ],
  },
  {
    q: "You're running a workshop for the team. What does it look like?",
    a: [
      { t: "BYTE",   label: "Tight structure, clear objectives, no wasted time." },
      { t: "QUANTA", label: "Evidence first. I want people to leave knowing how to think about the problem." },
      { t: "FLUX",   label: "I open with the question no one's thought to ask yet." },
      { t: "AURA",   label: "Collaborative. The room builds the answer together \u2014 I'm not delivering it to them." },
    ],
  },
  {
    q: "Leadership announces a bold new direction for the company. Your reaction?",
    a: [
      { t: "BYTE",   label: "Good. Now tell me what needs to be built to make it real." },
      { t: "AURA",   label: "Are we actually bringing people with us, or are we getting ahead of them?" },
      { t: "FLUX",   label: "About time. The old direction wasn't going to take us far enough." },
      { t: "QUANTA", label: "Let's look at what we actually know before we call this bold." },
    ],
  },
  {
    q: "You have a full week with no obligations. Just work, however you want. You...",
    a: [
      { t: "QUANTA", label: "Go deep into one thing I've never had proper time to understand." },
      { t: "AURA",   label: "Spend it with the people across the organisation I never get enough time with." },
      { t: "BYTE",   label: "Finally build the thing I've been sketching in my head for months." },
      { t: "FLUX",   label: "Map out what the next version of this team could actually look like." },
    ],
  },
  {
    q: "The team is split on a big decision and no one's moving. You...",
    a: [
      { t: "BYTE",   label: "Propose a small test. We'll learn more in a week than from another hour of debate." },
      { t: "AURA",   label: "Start a real conversation. I want to understand what's underneath each position." },
      { t: "QUANTA", label: "Find the assumption everyone's arguing about and go look for evidence." },
      { t: "FLUX",   label: "Reframe the question. Half the time the real choice isn't the one being debated." },
    ],
  },
  {
    q: "You discover a process that's been in place for years is quietly inefficient. You...",
    a: [
      { t: "AURA",   label: "Talk to the people who depend on it before touching a thing." },
      { t: "QUANTA", label: "Find out why it was set up this way in the first place." },
      { t: "BYTE",   label: "Redesign it. I've probably already got a cleaner version in my head." },
      { t: "FLUX",   label: "Escalate it. This is exactly the kind of thing we should be fixing." },
    ],
  },
  {
    q: "Ten years from now, what would make you feel like you'd done something that mattered?",
    a: [
      { t: "FLUX",   label: "A change that had already become unstoppable before anyone thought to resist it." },
      { t: "BYTE",   label: "Something I built that people are still using and relying on." },
      { t: "AURA",   label: "The people I helped find their confidence along the way." },
      { t: "QUANTA", label: "An insight that shifted how the field thinks about something." },
    ],
  },
];

/* ----------------------------- HELPERS ----------------------------- */
function hexA(hex, a) {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(f, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${a})`;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function usePrefersReducedMotion() {
  const [rm, setRm] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setRm(mq.matches);
    const fn = (e) => setRm(e.matches);
    mq.addEventListener?.("change", fn);
    return () => mq.removeEventListener?.("change", fn);
  }, []);
  return rm;
}

/* ----------------------------- ROOT ----------------------------- */
export default function QuadroHeroesActivation() {
  const [unlocked, setUnlocked] = useState(() => {
    if (!ACCESS) return true; // no env var = open (dev mode)
    try { return sessionStorage.getItem("qh_auth") === ACCESS; } catch (_) { return false; }
  });
  const [stage, setStage] = useState("hero"); // hero | quiz | result
  const [hi, setHi] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [userName, setUserName] = useState("");
  const [cardUrl, setCardUrl] = useState(null);
  const rm = usePrefersReducedMotion();

  // rotation is now driven by video onEnded events inside Hero

  const start = () => {
    setStage("quiz");
    setQIdx(0);
    setAnswers([]);
  };

  const answer = (k) => {
    const next = [...answers, k];
    setAnswers(next);
    if (qIdx + 1 < QUESTIONS.length) {
      setQIdx(qIdx + 1);
    } else {
      const tally = { QUANTA: 0, BYTE: 0, AURA: 0, FLUX: 0 };
      next.forEach((x) => tally[x]++);
      const maxScore = Math.max(...ORDER.map((k) => tally[k]));
      const tied = ORDER.filter((k) => tally[k] === maxScore);
      // Tiebreaker: pick the tied team whose answer appeared most recently
      const winner = tied.length === 1
        ? tied[0]
        : [...next].reverse().find((k) => tied.includes(k)) || tied[0];
      setResult({ winner, tally });
      setStage("result");
    }
  };

  const restart = () => {
    setStage("hero");
    setHi(0);
    setQIdx(0);
    setAnswers([]);
    setResult(null);
    setCardUrl(null);
  };

  const genCard = () => buildCard(result.winner, userName, setCardUrl);
  const dl = () => {
    if (!cardUrl) return;
    const a = document.createElement("a");
    a.href = cardUrl;
    a.download = `Quadro-${TEAMS[result.winner].name}.png`;
    a.click();
  };

  if (!unlocked) {
    return (
      <div style={st.root}>
        <style>{CSS}</style>
        <LockScreen onUnlock={() => setUnlocked(true)} />
      </div>
    );
  }

  return (
    <div style={st.root}>
      <style>{CSS}</style>
      <Ambient rm={rm} />
      <header style={st.header}>
        <div style={st.brand}>
          HEROES{" "}
          <span style={{ opacity: 0.5, fontWeight: 400 }}>
            of the Quadro Revolution
          </span>
        </div>
        <div style={st.servier}>SERVIER</div>
      </header>

      {stage === "hero" && (
        <Hero hi={hi} setHi={setHi} start={start} rm={rm} />
      )}
      {stage === "quiz" && (
        <Quiz
          qIdx={qIdx}
          q={QUESTIONS[qIdx]}
          total={QUESTIONS.length}
          onAnswer={answer}
          onBack={() => {
            if (qIdx > 0) {
              setQIdx(qIdx - 1);
              setAnswers(answers.slice(0, -1));
            } else setStage("hero");
          }}
        />
      )}
      {stage === "result" && result && (
        <Result
          result={result}
          userName={userName}
          setUserName={setUserName}
          cardUrl={cardUrl}
          genCard={genCard}
          dl={dl}
          restart={restart}
        />
      )}
    </div>
  );
}

/* ----------------------------- LOCK SCREEN ----------------------------- */
const ACCESS = import.meta.env.VITE_ACCESS_CODE;

function LockScreen({ onUnlock }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  const attempt = () => {
    if (ACCESS && code === ACCESS) {
      try { sessionStorage.setItem("qh_auth", ACCESS); } catch (_) {}
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div style={st.lockWrap}>
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at 30% 40%, rgba(232,10,10,0.09), transparent 55%), radial-gradient(ellipse at 75% 65%, rgba(15,46,236,0.09), transparent 55%)",
          pointerEvents: "none",
        }}
      />
      <div style={st.lockBox}>
        <div style={st.lockBrand}>
          HEROES{" "}
          <span style={{ opacity: 0.45, fontWeight: 400 }}>
            of the Quadro Revolution
          </span>
        </div>
        <div style={st.lockServier}>SERVIER</div>

        <div style={st.lockIcon}>🔒</div>

        <h2 style={st.lockTitle}>Enter access code</h2>
        <p style={st.lockSubtitle}>
          This experience is available exclusively to Servier teams.
        </p>

        <input
          style={{
            ...st.input,
            ...st.lockInput,
            borderColor: error ? "#E80A0A" : "rgba(255,242,229,0.2)",
          }}
          className={error ? "lockShake" : ""}
          type="password"
          placeholder="Access code"
          value={code}
          autoFocus
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && attempt()}
        />

        {error && (
          <div style={st.lockError}>Incorrect code — try again.</div>
        )}

        <button
          className="cta"
          style={{
            ...st.cta,
            marginTop: 20,
            width: "100%",
            justifyContent: "center",
            borderColor: "rgba(255,242,229,0.35)",
          }}
          onClick={attempt}
        >
          Enter <span style={{ marginLeft: 10 }}>&rarr;</span>
        </button>
      </div>
    </div>
  );
}

/* ----------------------------- AMBIENT BG ----------------------------- */
function Ambient({ rm }) {
  return (
    <div aria-hidden style={st.ambient}>
      <div
        style={{
          ...st.ambientBlob,
          background:
            "radial-gradient(circle at 30% 30%, rgba(232,10,10,0.10), transparent 60%)",
          animation: rm ? "none" : "drift1 22s ease-in-out infinite",
        }}
      />
      <div
        style={{
          ...st.ambientBlob,
          background:
            "radial-gradient(circle at 70% 60%, rgba(15,46,236,0.10), transparent 60%)",
          animation: rm ? "none" : "drift2 28s ease-in-out infinite",
        }}
      />
    </div>
  );
}

/* ----------------------------- AVATAR (placeholder) ----------------------------- */
function Avatar({ team, big }) {
  const t = TEAMS[team];
  const size = big ? 280 : 150;
  return (
    <div style={{ width: size, height: size, position: "relative" }}>
      <svg viewBox="0 0 200 280" width={size} height={size}>
        <defs>
          <radialGradient id={`g-${team}`} cx="50%" cy="38%" r="62%">
            <stop offset="0%" stopColor={t.color} stopOpacity="0.9" />
            <stop offset="60%" stopColor={t.color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={t.color} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`l-${team}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor={t.color} stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {/* capsule frame — signature shape */}
        <rect
          x="40"
          y="20"
          width="120"
          height="240"
          rx="60"
          fill="none"
          stroke={t.color}
          strokeWidth="3"
          opacity="0.8"
        />
        {/* energy bloom */}
        <ellipse cx="100" cy="110" rx="78" ry="96" fill={`url(#g-${team})`} />
        {/* silhouette */}
        <path
          d="M55 200 C58 140 72 112 100 108 C128 112 142 140 145 200 C130 188 115 184 100 184 C85 184 70 188 55 200 Z"
          fill={`url(#l-${team})`}
          opacity="0.85"
        />
        {/* core glow on chest — the capsule motif echoed */}
        <rect x="92" y="138" width="16" height="30" rx="8" fill="#fff" opacity="0.9" />
        <rect x="92" y="138" width="16" height="30" rx="8" fill={t.color} opacity="0.5" />
      </svg>
    </div>
  );
}

/* ----------------------------- HERO STAGE ----------------------------- */
function Hero({ hi, setHi, start, rm }) {
  const t = TEAMS[ORDER[hi]];
  const videoRefs = useRef({});

  // When hi changes: play the active video from the start, pause all others
  useEffect(() => {
    ORDER.forEach((key, i) => {
      const v = videoRefs.current[key];
      if (!v) return;
      if (i === hi) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [hi]);

  // Called when the active video finishes — advance to next hero
  const advance = useCallback(
    (fromIndex) => {
      setHi((current) => {
        if (current === fromIndex) return (fromIndex + 1) % ORDER.length;
        return current;
      });
    },
    [setHi]
  );

  return (
    <main style={st.heroWrap}>
      {/* Background videos — only active video plays; crossfade via opacity */}
      {ORDER.map((key, i) => (
        <video
          key={key}
          ref={(el) => { videoRefs.current[key] = el; }}
          muted
          playsInline
          preload="auto"
          aria-hidden
          onEnded={() => advance(i)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            opacity: i === hi ? 1 : 0,
            transition: rm ? "none" : "opacity 0.9s cubic-bezier(.4,0,.2,1)",
            zIndex: 0,
          }}
        >
          <source src={TEAMS[key].video} type="video/mp4" />
        </video>
      ))}

      {/* Gradient overlay — dark left for text, transparent right for image */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(5,5,7,0.90) 0%, rgba(5,5,7,0.72) 38%, rgba(5,5,7,0.22) 68%, rgba(5,5,7,0) 100%)",
          zIndex: 1,
        }}
      />

      {/* Left content panel */}
      <div style={{ ...st.heroContent, zIndex: 2, position: "relative" }}>
        <h1 style={st.h1}>
          Which hero
          <br />
          are you?
        </h1>
        <p style={st.heroLede}>
          Every revolution is led by heroes. This one is led by four forces —
          Science, Technology, Emotion and Change. Take the test and discover
          the team you were built to lead.
        </p>
        <button
          className="cta"
          style={{ ...st.cta, boxShadow: `0 0 30px ${t.glow}`, borderColor: t.color }}
          onClick={start}
        >
          Begin the test <span style={{ marginLeft: 10 }}>&rarr;</span>
        </button>

        <div style={st.dots}>
          {ORDER.map((k, i) => (
            <button
              key={k}
              aria-label={TEAMS[k].name}
              onClick={() => setHi(i)}
              style={{
                ...st.dot,
                width: i === hi ? 34 : 10,
                background: i === hi ? TEAMS[k].color : "rgba(255,255,255,0.25)",
                boxShadow: i === hi ? `0 0 12px ${TEAMS[k].glow}` : "none",
              }}
            />
          ))}
        </div>
      </div>

      {/* Hero name — absolutely positioned on right, per-hero vertical offset */}
      <div
        className="qFade heroNameOverlay"
        key={t.key}
        style={{
          position: "absolute",
          right: "8%",
          top: t.nameTop,
          textAlign: "right",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontSize: "clamp(52px, 6.5vw, 86px)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1,
            color: t.key === "FLUX" ? "#fff" : t.color,
            textShadow: `0 0 60px ${t.glow}, 0 2px 40px rgba(0,0,0,0.6)`,
          }}
        >
          {t.name.toUpperCase()}
        </div>
        <div
          style={{
            fontSize: "clamp(13px, 1.2vw, 16px)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#FFF2E5",
            opacity: 0.88,
            marginTop: 8,
            textShadow: "0 1px 12px rgba(0,0,0,0.8)",
          }}
        >
          {t.hero}.
        </div>
      </div>
    </main>
  );
}

/* ----------------------------- QUIZ STAGE ----------------------------- */
function Quiz({ qIdx, q, total, onAnswer, onBack }) {
  const pct = Math.round(((qIdx) / total) * 100);
  return (
    <main style={st.quizWrap}>
      <div style={st.quizInner}>
        <div style={st.quizTop}>
          <button className="link" style={st.back} onClick={onBack}>
            &larr; Back
          </button>
          <div style={st.quizCount}>
            {qIdx + 1} / {total}
          </div>
        </div>
        <div style={st.progTrack}>
          <div style={{ ...st.progFill, width: `${pct}%` }} />
        </div>

        <h2 className="qFade" key={qIdx} style={st.quizQ}>
          {q.q}
        </h2>

        <div style={st.options}>
          {q.a.map((opt, i) => {
            const tt = TEAMS[opt.t];
            return (
              <button
                key={i}
                className="opt qFade"
                style={{
                  ...st.opt,
                  animationDelay: `${i * 70}ms`,
                  "--c": "rgba(255,242,229,0.5)",
                  "--soft": "rgba(255,242,229,0.06)",
                }}
                onClick={() => onAnswer(opt.t)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

/* ----------------------------- RADAR CHART ----------------------------- */
function RadarChart({ tally, winner }) {
  const size = 300,
    cx = size / 2,
    cy = size / 2,
    R = 110;
  const max = Math.max(1, ...ORDER.map((k) => tally[k]));
  const axes = [
    { k: "QUANTA", ang: -90 },
    { k: "BYTE", ang: 0 },
    { k: "AURA", ang: 90 },
    { k: "FLUX", ang: 180 },
  ];
  const pt = (ang, r) => {
    const a = (ang * Math.PI) / 180;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  const rings = [0.25, 0.5, 0.75, 1];
  const poly = axes.map((ax) => {
    const r = (tally[ax.k] / max) * R;
    return pt(ax.ang, r);
  });
  const polyStr = poly.map((p) => p.join(",")).join(" ");
  const wcol = winner === "FLUX" ? "#fff" : TEAMS[winner].color;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {rings.map((rr, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={R * rr}
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="1"
        />
      ))}
      {axes.map((ax) => {
        const [x, y] = pt(ax.ang, R);
        return (
          <line
            key={ax.k}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1"
          />
        );
      })}
      <polygon
        points={polyStr}
        fill={hexA(winner === "FLUX" ? "#FFFFFF" : TEAMS[winner].color, 0.18)}
        stroke={wcol}
        strokeWidth="2"
      />
      {poly.map((p, i) => {
        const k = axes[i].k;
        const c = k === "FLUX" ? "#fff" : TEAMS[k].color;
        return <circle key={i} cx={p[0]} cy={p[1]} r="4" fill={c} />;
      })}
      {axes.map((ax) => {
        const [x, y] = pt(ax.ang, R + 22);
        return (
          <text
            key={ax.k}
            x={x}
            y={y}
            fill="rgba(255,255,255,0.65)"
            fontSize="12"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {TEAMS[ax.k].name}
          </text>
        );
      })}
    </svg>
  );
}

/* ----------------------------- RESULT STAGE ----------------------------- */
function Result({ result, userName, setUserName, cardUrl, genCard, dl, restart }) {
  const t = TEAMS[result.winner];
  const [portraitFailed, setPortraitFailed] = useState(false);
  const accentColor = t.key === "FLUX" ? "#fff" : t.color;

  return (
    <main style={st.resultWrap}>
      {/* Full-page team color glow */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 0%, ${hexA(t.color, 0.28)} 0%, transparent 60%)`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={{ ...st.resultInner, position: "relative", zIndex: 1 }}>
        <div style={st.resultHeader}>

          {/* Portrait or SVG fallback */}
          <div style={{ ...st.resultPortraitWrap, boxShadow: `0 0 80px ${t.glow}`, borderColor: hexA(t.color, 0.5) }}>
            {t.portrait && !portraitFailed ? (
              <img
                src={t.portrait}
                alt={t.name}
                style={st.resultPortraitImg}
                onError={() => setPortraitFailed(true)}
              />
            ) : (
              <Avatar team={t.key} big />
            )}
          </div>

          {/* You are + team name */}
          <div style={st.resultYouAre}>You are</div>
          <div style={{ ...st.resultName, color: accentColor }}>
            {t.name.toUpperCase()}
          </div>
          <div style={st.resultHero}>{t.hero}</div>
          <div style={st.resultTrait}>{t.trait}</div>
          <p style={st.resultDesc}>{t.desc}</p>
        </div>

        <div style={st.block}>
          <div style={st.blockTitle}>Your force profile</div>
          <div style={{ display: "flex", justifyContent: "center", margin: "12px 0 26px" }}>
            <RadarChart tally={result.tally} winner={result.winner} />
          </div>
          {ORDER.map((k) => {
            const v = result.tally[k];
            const w = Math.round((v / QUESTIONS.length) * 100);
            const tt = TEAMS[k];
            return (
              <div key={k} style={st.scoreRow}>
                <div style={st.scoreName}>{tt.name}</div>
                <div style={st.scoreTrack}>
                  <div
                    style={{
                      height: "100%",
                      width: `${w}%`,
                      background: tt.key === "FLUX" ? "#fff" : tt.color,
                      borderRadius: 999,
                      boxShadow: `0 0 14px ${tt.glow}`,
                      transition: "width 1s cubic-bezier(.2,.8,.2,1)",
                    }}
                  />
                </div>
                <div style={st.scoreVal}>{v}</div>
              </div>
            );
          })}
        </div>

        <div style={st.block}>
          <div style={st.blockTitle}>Why you belong to {t.name}</div>
          {t.why.map((w, i) => (
            <div key={i} style={st.whyRow}>
              <span
                style={{
                  ...st.whyDot,
                  background: t.key === "FLUX" ? "#fff" : t.color,
                  boxShadow: `0 0 10px ${t.glow}`,
                }}
              />
              <span>{w}</span>
            </div>
          ))}
        </div>

        <div style={st.share}>
          <div style={st.blockTitle}>Claim your team card</div>
          <p style={st.shareLede}>
            Add your name, generate your card, and share it on social.
          </p>
          <div style={st.shareCtrls}>
            <input
              style={st.input}
              placeholder="Your name (optional)"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              maxLength={24}
            />
            <button
              className="cta"
              style={{ ...st.ghost, borderColor: t.color }}
              onClick={genCard}
            >
              Generate card
            </button>
          </div>
          {cardUrl && (
            <div
              className="qFade"
              style={{
                marginTop: 22,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <img
                src={cardUrl}
                alt="Your team card"
                style={{
                  width: "100%",
                  maxWidth: 380,
                  borderRadius: 16,
                  border: `1px solid ${hexA(t.color, 0.3)}`,
                }}
              />
              <button
                className="cta"
                style={{
                  ...st.cta,
                  borderColor: t.color,
                  boxShadow: `0 0 24px ${t.glow}`,
                  marginTop: 16,
                }}
                onClick={dl}
              >
                Download card &darr;
              </button>
            </div>
          )}
        </div>

        <button className="link" style={st.restart} onClick={restart}>
          Take the test again
        </button>
      </div>
    </main>
  );
}

/* ----------------------------- SHARE CARD (canvas) ----------------------------- */
function buildCard(teamKey, userName, cb) {
  const t = TEAMS[teamKey];
  const W = 1080,
    H = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // background
  ctx.fillStyle = "#050507";
  ctx.fillRect(0, 0, W, H);

  // energy bloom
  const g = ctx.createRadialGradient(W / 2, H * 0.42, 40, W / 2, H * 0.42, 620);
  g.addColorStop(0, hexA(t.color, 0.5));
  g.addColorStop(0.5, hexA(t.color, 0.12));
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // top arc of light
  ctx.strokeStyle = hexA(t.color, 0.8);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(W / 2, -120, 520, 360, 0, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();

  // capsule frame — signature
  ctx.strokeStyle = t.color;
  ctx.lineWidth = 4;
  ctx.shadowColor = t.color;
  ctx.shadowBlur = 40;
  roundRect(ctx, W / 2 - 150, H * 0.3, 300, 420, 150);
  ctx.stroke();
  ctx.shadowBlur = 0;

  // figure glow inside capsule
  const fg = ctx.createRadialGradient(W / 2, H * 0.42, 10, W / 2, H * 0.42, 200);
  fg.addColorStop(0, hexA(t.color, 0.9));
  fg.addColorStop(1, "transparent");
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.arc(W / 2, H * 0.42, 200, 0, Math.PI * 2);
  ctx.fill();

  // header
  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 34px Arial";
  ctx.fillText("HEROES OF THE QUADRO REVOLUTION", W / 2, 110);

  // team hero label
  ctx.fillStyle = hexA("#FFFFFF", 0.7);
  ctx.font = "600 30px Arial";
  ctx.fillText(t.hero.toUpperCase(), W / 2, H * 0.8);

  // team name
  ctx.fillStyle = t.key === "FLUX" ? "#FFFFFF" : t.color;
  ctx.font = "800 96px Arial";
  ctx.fillText(t.name.toUpperCase(), W / 2, H * 0.88);

  // trait line
  ctx.fillStyle = hexA("#FFFFFF", 0.85);
  ctx.font = "500 30px Arial";
  ctx.fillText(t.line, W / 2, H * 0.92);

  // user name
  if (userName && userName.trim()) {
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 40px Arial";
    ctx.fillText(userName.trim().toUpperCase(), W / 2, H * 0.97);
  }

  // footer
  ctx.fillStyle = hexA("#FFFFFF", 0.45);
  ctx.font = "600 22px Arial";
  ctx.fillText("SERVIER", W / 2, H - 28);

  cb(canvas.toDataURL("image/png"));
}

/* ----------------------------- STYLES ----------------------------- */
const FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

const st = {
  root: {
    minHeight: "100vh",
    background: "#050507",
    color: "#FFF2E5",
    fontFamily: FONT,
    position: "relative",
    overflow: "hidden",
  },
  ambient: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 },
  ambientBlob: { position: "absolute", inset: "-20%", filter: "blur(20px)" },
  header: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "22px 32px",
    letterSpacing: "0.04em",
  },
  brand: { fontWeight: 800, fontSize: 16, letterSpacing: "0.12em" },
  servier: { fontWeight: 700, fontSize: 13, opacity: 0.6, letterSpacing: "0.3em" },

  /* HERO */
  heroWrap: {
    position: "relative",
    zIndex: 1,
    minHeight: "calc(100vh - 70px)",
    display: "flex",
    alignItems: "center",
    overflow: "hidden",
  },
  heroContent: {
    padding: "60px 32px 60px max(24px, 4vw)",
    maxWidth: 720,
    width: "100%",
  },
  eyebrow: {
    textTransform: "uppercase",
    letterSpacing: "0.28em",
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 18,
  },
  h1: {
    fontSize: "clamp(48px, 7vw, 92px)",
    lineHeight: 0.95,
    margin: "0 0 28px",
    fontWeight: 800,
    letterSpacing: "-0.02em",
    textTransform: "uppercase",
  },
  heroLede: { fontSize: 18, lineHeight: 1.65, opacity: 0.85, maxWidth: 460, marginBottom: 36 },
  cta: {
    display: "inline-flex",
    alignItems: "center",
    background: "transparent",
    color: "#FFF2E5",
    border: "1.5px solid",
    borderRadius: 999,
    padding: "17px 38px",
    fontSize: 17,
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform .2s ease, box-shadow .3s ease",
  },
  ghost: {
    background: "transparent",
    color: "#FFF2E5",
    border: "1.5px solid",
    borderRadius: 999,
    padding: "14px 24px",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  dots: { display: "flex", gap: 10, marginTop: 38, alignItems: "center" },
  dot: { height: 10, borderRadius: 999, border: "none", cursor: "pointer", padding: 0, transition: "all .4s ease" },

  /* QUIZ */
  quizWrap: {
    position: "relative",
    zIndex: 1,
    minHeight: "calc(100vh - 70px)",
    display: "flex",
    alignItems: "center",
    padding: "0 24px",
  },
  quizInner: { maxWidth: 680, margin: "0 auto", width: "100%" },
  quizTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  back: { background: "none", border: "none", color: "#FFF2E5", opacity: 0.6, cursor: "pointer", fontSize: 14 },
  quizCount: { fontSize: 13, opacity: 0.5, letterSpacing: "0.1em" },
  progTrack: { height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 999, overflow: "hidden", marginBottom: 36 },
  progFill: { height: "100%", background: "#FFF2E5", borderRadius: 999, transition: "width .5s cubic-bezier(.2,.8,.2,1)" },
  quizQ: { fontSize: "clamp(24px, 3.6vw, 34px)", fontWeight: 700, lineHeight: 1.2, margin: "0 0 30px", letterSpacing: "-0.01em" },
  options: { display: "flex", flexDirection: "column", gap: 14 },
  opt: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    textAlign: "left",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.10)",
    color: "#FFF2E5",
    borderRadius: 14,
    padding: "18px 20px",
    fontSize: 16,
    lineHeight: 1.4,
    cursor: "pointer",
    transition: "border-color .2s, background .2s, transform .15s",
  },
  optDot: { width: 10, height: 10, borderRadius: 999, flexShrink: 0 },

  /* RESULT */
  resultWrap: { position: "relative", zIndex: 1, padding: "40px 24px 80px" },
  resultInner: { maxWidth: 680, margin: "0 auto", width: "100%" },
  resultHeader: { textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" },
  resultPortraitWrap: {
    width: 220,
    height: 270,
    borderRadius: 20,
    overflow: "hidden",
    border: "2px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    flexShrink: 0,
  },
  resultPortraitImg: { width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" },
  resultYouAre: { textTransform: "uppercase", letterSpacing: "0.3em", fontSize: 13, opacity: 0.55, marginBottom: 8 },
  resultName: { fontSize: "clamp(52px, 8vw, 88px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1, marginBottom: 10 },
  resultHero: { fontSize: 18, opacity: 0.85, letterSpacing: "0.06em", marginBottom: 6 },
  resultTrait: { fontSize: 14, opacity: 0.5, fontStyle: "italic", marginBottom: 20 },
  resultDesc: { fontSize: 17, lineHeight: 1.7, opacity: 0.85, maxWidth: 540, margin: "0 auto" },
  block: { marginTop: 46, padding: "26px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18 },
  blockTitle: { fontSize: 13, textTransform: "uppercase", letterSpacing: "0.2em", opacity: 0.6, marginBottom: 18 },
  scoreRow: { display: "flex", alignItems: "center", gap: 14, marginBottom: 14 },
  scoreName: { width: 70, fontSize: 14, opacity: 0.8 },
  scoreTrack: { flex: 1, height: 8, background: "rgba(255,255,255,0.08)", borderRadius: 999, overflow: "hidden" },
  scoreVal: { width: 24, textAlign: "right", fontSize: 14, opacity: 0.7, fontVariantNumeric: "tabular-nums" },
  whyRow: { display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14, fontSize: 15, lineHeight: 1.55, opacity: 0.9 },
  whyDot: { width: 9, height: 9, borderRadius: 999, marginTop: 7, flexShrink: 0 },
  share: { marginTop: 46, padding: "26px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18 },
  shareLede: { fontSize: 14, opacity: 0.7, lineHeight: 1.5, marginTop: -6, marginBottom: 18 },
  shareCtrls: { display: "flex", gap: 12, flexWrap: "wrap" },
  input: {
    flex: 1,
    minWidth: 180,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 999,
    padding: "14px 20px",
    color: "#FFF2E5",
    fontSize: 15,
    outline: "none",
    fontFamily: FONT,
  },
  restart: { display: "block", margin: "40px auto 0", background: "none", border: "none", color: "#FFF2E5", opacity: 0.5, cursor: "pointer", fontSize: 14, textDecoration: "underline" },

  /* LOCK SCREEN */
  lockWrap: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    position: "relative",
  },
  lockBox: {
    width: "100%",
    maxWidth: 420,
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  lockBrand: {
    fontWeight: 800,
    fontSize: 13,
    letterSpacing: "0.12em",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  lockServier: {
    fontWeight: 700,
    fontSize: 11,
    opacity: 0.4,
    letterSpacing: "0.35em",
    textTransform: "uppercase",
    marginBottom: 48,
  },
  lockIcon: {
    fontSize: 36,
    marginBottom: 20,
    opacity: 0.7,
  },
  lockTitle: {
    fontSize: 26,
    fontWeight: 700,
    letterSpacing: "-0.01em",
    margin: "0 0 10px",
  },
  lockSubtitle: {
    fontSize: 14,
    opacity: 0.55,
    lineHeight: 1.6,
    marginBottom: 28,
    maxWidth: 320,
  },
  lockInput: {
    width: "100%",
    textAlign: "center",
    fontSize: 17,
    letterSpacing: "0.15em",
    transition: "border-color 0.2s",
  },
  lockError: {
    fontSize: 13,
    color: "#E80A0A",
    marginTop: 10,
    opacity: 0.9,
  },
};

/* ----------------------------- KEYFRAMES / GLOBAL ----------------------------- */
const CSS = `
  @keyframes qfade { from { opacity:0; transform: translateY(10px);} to {opacity:1; transform:none;} }
  .qFade { animation: qfade .6s cubic-bezier(.2,.8,.2,1) both; }
  @keyframes lockShake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
  .lockShake { animation: lockShake 0.45s ease; }
  @keyframes drift1 { 0%,100%{transform:translate(0,0);} 50%{transform:translate(4%, 3%);} }
  @keyframes drift2 { 0%,100%{transform:translate(0,0);} 50%{transform:translate(-4%, -3%);} }
  .cta:hover { transform: translateY(-2px); }
  .opt:hover { border-color: var(--c) !important; background: var(--soft) !important; transform: translateX(4px); }
  .opt:focus-visible, .cta:focus-visible, .link:focus-visible { outline: 2px solid #FFF2E5; outline-offset: 3px; }
  input::placeholder { color: rgba(255,242,229,0.4); }
  @media (max-width: 820px) {
    .qFade { animation-duration: .4s; }
    .heroNameOverlay { right: 50% !important; transform: translateX(50%); top: auto !important; bottom: 22% !important; text-align: center !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
`;
