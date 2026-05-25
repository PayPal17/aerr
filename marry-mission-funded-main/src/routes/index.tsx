import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import "../styles/operation-marry.css";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Operation Marry — Fund Our Wedding with $MARRY" },
      {
        name: "description",
        content:
          "She's 10,000km away. My salary isn't enough. So I let the internet fund our wedding. Live ceremony. Real love. One coin. $MARRY.",
      },
      { property: "og:title", content: "Operation Marry — Fund Our Wedding with $MARRY" },
      {
        property: "og:description",
        content: "A memecoin love story. Live ceremony. Real love. One coin. 💍",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Operation Marry — $MARRY" },
      { name: "twitter:description", content: "Live ceremony. Real love. One coin. 💍" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap",
      },
    ],
  }),
});

function Starfield() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    type Star = { x: number; y: number; r: number; a: number; s: number; vx: number; vy: number; hue: number };
    type Shoot = { x: number; y: number; vx: number; vy: number; life: number; max: number };
    let stars: Star[] = [];
    let shoots: Shoot[] = [];
    let w = 0, h = 0, dpr = 1;
    const mouse = { x: 0, y: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.floor((w * h) / 5500);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.2,
        a: Math.random() * Math.PI * 2,
        s: Math.random() * 0.025 + 0.005,
        vx: (Math.random() - 0.5) * 0.06,
        vy: (Math.random() - 0.5) * 0.06,
        hue: Math.random() < 0.18 ? 280 : 45,
      }));
    };

    const spawn = () => {
      const left = Math.random() < 0.5;
      const y = Math.random() * h * 0.55;
      const speed = 9 + Math.random() * 7;
      shoots.push({
        x: left ? -60 : w + 60,
        y,
        vx: left ? speed : -speed,
        vy: speed * 0.45,
        life: 0,
        max: 65 + Math.random() * 35,
      });
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / w - 0.5) * 2;
      mouse.y = (e.clientY / h - 0.5) * 2;
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const px = mouse.x * 10;
      const py = mouse.y * 10;

      for (const st of stars) {
        st.a += st.s;
        st.x += st.vx;
        st.y += st.vy;
        if (st.x < 0) st.x = w;
        if (st.x > w) st.x = 0;
        if (st.y < 0) st.y = h;
        if (st.y > h) st.y = 0;
        const op = 0.4 + Math.sin(st.a) * 0.55;
        const depth = st.r / 1.8;
        ctx.beginPath();
        ctx.arc(st.x + px * depth, st.y + py * depth, st.r, 0, Math.PI * 2);
        if (st.hue === 45) {
          ctx.fillStyle = `rgba(255, 243, 214, ${Math.max(0.05, op)})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = "rgba(230, 201, 138, 0.9)";
        } else {
          ctx.fillStyle = `rgba(200, 170, 240, ${Math.max(0.05, op * 0.85)})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = "rgba(160, 120, 220, 0.8)";
        }
        ctx.fill();
      }

      if (Math.random() < 0.01) spawn();
      ctx.shadowBlur = 0;
      shoots = shoots.filter((s) => s.life < s.max);
      for (const s of shoots) {
        s.x += s.vx;
        s.y += s.vy;
        s.life++;
        const t = s.life / s.max;
        const alpha = Math.sin(t * Math.PI);
        const tailX = s.x - s.vx * 10;
        const tailY = s.y - s.vy * 10;
        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, "rgba(255,243,214,0)");
        grad.addColorStop(1, `rgba(255,248,225,${alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        // glow head
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.shadowBlur = 14;
        ctx.shadowColor = "rgba(255,243,214,1)";
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="om-stars" aria-hidden="true" />;
}

function Ring() {
  return (
    <svg className="om-ring-svg" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="bandGrad" cx="0.5" cy="0.5" r="0.55">
          <stop offset="55%" stopColor="rgba(0,0,0,0)" />
          <stop offset="62%" stopColor="#6b5026" />
          <stop offset="72%" stopColor="#e6c98a" />
          <stop offset="82%" stopColor="#c8a96e" />
          <stop offset="92%" stopColor="#6b5026" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <linearGradient id="diamondGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#fff3d6" />
          <stop offset="70%" stopColor="#e6c98a" />
          <stop offset="100%" stopColor="#c8a96e" />
        </linearGradient>
        <linearGradient id="prongGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6c98a" />
          <stop offset="100%" stopColor="#6b5026" />
        </linearGradient>
        <radialGradient id="diamondGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="rgba(255,255,255,1)" />
          <stop offset="100%" stopColor="rgba(255,243,214,0)" />
        </radialGradient>
      </defs>

      {/* main gold band — solid gold ellipse for visibility, then darker inner */}
      <ellipse cx="100" cy="118" rx="68" ry="64" fill="#c8a96e" />
      <ellipse cx="100" cy="118" rx="68" ry="64" fill="url(#bandGrad)" />
      {/* inner hole (transparent band effect) */}
      <ellipse cx="100" cy="120" rx="48" ry="46" fill="#0a0612" />
      {/* highlights on band */}
      <ellipse cx="100" cy="118" rx="68" ry="64" fill="none" stroke="rgba(255,243,214,0.5)" strokeWidth="1.2" />
      <ellipse cx="100" cy="120" rx="48" ry="46" fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth="1.5" />

      {/* moving highlight on band */}
      <g className="om-ring-highlight" style={{ transformOrigin: "100px 115px" }}>
        <ellipse cx="100" cy="53" rx="14" ry="6" fill="rgba(255,255,255,0.85)" opacity="0.9" />
      </g>

      {/* prongs */}
      <path d="M82 55 L86 38 L90 55 Z" fill="url(#prongGrad)" />
      <path d="M110 55 L114 38 L118 55 Z" fill="url(#prongGrad)" />
      <path d="M96 55 L100 32 L104 55 Z" fill="url(#prongGrad)" />

      {/* diamond glow */}
      <circle cx="100" cy="35" r="28" fill="url(#diamondGlow)" className="om-diamond-twinkle" />

      {/* diamond */}
      <g className="om-diamond-twinkle">
        <polygon points="100,12 122,30 100,58 78,30" fill="url(#diamondGrad)" />
        {/* facets */}
        <polygon points="100,12 100,58 78,30" fill="rgba(0,0,0,0.12)" />
        <polygon points="100,12 122,30 100,30" fill="rgba(255,255,255,0.35)" />
        <polyline points="78,30 122,30" stroke="rgba(255,255,255,0.6)" strokeWidth="0.6" fill="none" />
        <polyline points="100,12 100,58" stroke="rgba(0,0,0,0.15)" strokeWidth="0.4" fill="none" />
        {/* sparkle */}
        <circle cx="92" cy="22" r="1.5" fill="#fff" />
      </g>
    </svg>
  );
}

function AnimatedTitle({ text }: { text: string }) {
  const words = text.split(" ");
  let charIndex = 0;
  return (
    <h1 className="om-title" aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="om-title-word" aria-hidden="true">
          {word.split("").map((c, ci) => {
            const delay = 0.6 + charIndex * 0.06;
            charIndex++;
            return (
              <span key={ci} style={{ animationDelay: `${delay}s` }}>
                {c}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

function Index() {
  return (
    <div className="om-root">
      <Starfield />
      <div className="om-nebula" aria-hidden="true" />
      <div className="om-spotlight" aria-hidden="true" />
      <div className="om-vignette" aria-hidden="true" />
      <div className="om-grain" aria-hidden="true" />

      <main className="om-page">
        <section className="om-hero">
          <div className="om-ring-stage om-fade om-fade-1" aria-hidden="true">
            <div className="om-rays" />
            <div className="om-orbit om-orbit--slow">
              <span className="om-spark om-spark--xs" />
              <span className="om-spark om-spark--xs" />
              <span className="om-spark om-spark--xs" />
              <span className="om-spark om-spark--xs" />
            </div>
            <div className="om-orbit">
              <span className="om-spark" />
              <span className="om-spark" />
              <span className="om-spark" />
              <span className="om-spark" />
            </div>
            <div className="om-orbit om-orbit--rev">
              <span className="om-spark om-spark--xs" />
              <span className="om-spark om-spark--xs" />
              <span className="om-spark om-spark--xs" />
              <span className="om-spark om-spark--xs" />
            </div>
            <div className="om-ring-float">
              <Ring />
            </div>
          </div>

          <AnimatedTitle text="OPERATION MARRY" />

          <p className="om-tagline om-fade om-fade-3">
            A love story funded by the internet
          </p>
        </section>

        <section className="om-section om-fade om-fade-4">
          <div className="om-story-card">
            <p className="om-story">
              She's <strong>10,000km</strong> away. My salary isn't enough.
              So I let the internet fund our wedding.
              <br />
              <strong>Live ceremony. Real love. One coin.</strong> 💍
            </p>
          </div>
        </section>

        <section className="om-fade om-fade-5 om-marry-wrap" aria-label="$MARRY token">
          <div className="om-marry-shine" aria-hidden="true" />
          <h2 className="om-marry">$MARRY</h2>
          <p className="om-marry-sub">The coin of the ceremony</p>
        </section>

        <section className="om-section om-mission om-fade om-fade-5" aria-label="Mission status">
          <div className="om-mission-head">
            <span className="om-mission-dot" />
            <span className="om-mission-label">Mission Status · Live</span>
          </div>
          <div className="om-mission-grid">
            <div className="om-mission-cell">
              <div className="om-mission-value">10,000<span>km</span></div>
              <div className="om-mission-key">Distance to her</div>
            </div>
            <div className="om-mission-cell">
              <div className="om-mission-value">1</div>
              <div className="om-mission-key">Ring on the way</div>
            </div>
            <div className="om-mission-cell">
              <div className="om-mission-value">∞</div>
              <div className="om-mission-key">Love supply</div>
            </div>
            <div className="om-mission-cell">
              <div className="om-mission-value">Soon™</div>
              <div className="om-mission-key">Live ceremony</div>
            </div>
          </div>
        </section>

        <nav className="om-cta om-fade om-fade-6" aria-label="Primary actions">
          <a
            className="om-btn om-btn--primary"
            href="https://x.com/OperationMarry"
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow the Mission
          </a>
          {/* TODO: replace BUY_MARRY_URL with the official $MARRY contract / swap URL once minted */}
          <a
            className="om-btn"
            href="https://dexscreener.com/search?q=MARRY"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buy $MARRY
          </a>
        </nav>

        <footer className="om-footer om-fade om-fade-6">
          © Operation Marry · 💍
        </footer>
      </main>
    </div>
  );
}
