import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/* Loading Screen Component                                           */
/* ------------------------------------------------------------------ */

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(1);
  const [isExiting, setIsExiting] = useState(false);
  const countRef = useRef(1);

  useEffect(() => {
    const duration = 2500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth acceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(1 + eased * 99);
      
      if (current !== countRef.current) {
        countRef.current = current;
        setCount(current);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(100);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 800);
        }, 300);
      }
    };

    requestAnimationFrame(animate);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-all duration-700 ${
        isExiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      {/* Grid background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />

      {/* Content */}
      <div className="relative flex flex-col items-center">
        {/* Large counter */}
        <div className="relative">
          <span
            className="font-display text-[clamp(8rem,25vw,18rem)] font-bold leading-none tracking-[-0.08em] text-white"
            style={{
              textShadow: "0 0 80px rgba(255,255,255,0.15)",
            }}
          >
            {count.toString().padStart(3, "0")}
          </span>

          {/* Glow effect behind number */}
          <div
            className="absolute left-1/2 top-1/2 -z-10 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle, rgba(255,255,255,${0.1 + (count / 100) * 0.15}) 0%, transparent 70%)`,
              opacity: 0.5 + (count / 100) * 0.5,
            }}
          />
        </div>

        {/* Progress bar */}
        <div className="mt-8 w-[200px] sm:w-[280px]">
          <div className="h-[2px] w-full bg-white/10">
            <div
              className="h-full bg-white transition-all duration-100 ease-out"
              style={{ width: `${count}%` }}
            />
          </div>
        </div>

        {/* Label */}
        <div className="mt-6 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.4em] text-neutral-500">
          <span className="h-[1px] w-8 bg-neutral-700" />
          <span>Loading Portfolio</span>
          <span className="h-[1px] w-8 bg-neutral-700" />
        </div>

        {/* Percentage indicator */}
        <div className="mt-4 font-mono text-xs tracking-[0.2em] text-neutral-600">
          {count}%
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute left-8 top-8 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-neutral-700">
        VK® 2026
      </div>
      <div className="absolute bottom-8 right-8 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-neutral-700">
        Data Analyst
      </div>

      {/* Animated border frame */}
      <div className="pointer-events-none absolute inset-8 border border-white/5">
        <div
          className="absolute left-0 top-0 h-[1px] bg-white transition-all duration-100"
          style={{ width: `${count}%` }}
        />
        <div
          className="absolute right-0 top-0 h-[1px] bg-white transition-all duration-100"
          style={{ width: `${count}%` }}
        />
        <div
          className="absolute bottom-0 left-0 h-[1px] bg-white transition-all duration-100"
          style={{ width: `${count}%` }}
        />
        <div
          className="absolute bottom-0 right-0 h-[1px] bg-white transition-all duration-100"
          style={{ width: `${count}%` }}
        />
        <div
          className="absolute left-0 top-0 w-[1px] bg-white transition-all duration-100"
          style={{ height: `${count}%` }}
        />
        <div
          className="absolute right-0 top-0 w-[1px] bg-white transition-all duration-100"
          style={{ height: `${count}%` }}
        />
        <div
          className="absolute bottom-0 left-0 w-[1px] bg-white transition-all duration-100"
          style={{ height: `${count}%` }}
        />
        <div
          className="absolute bottom-0 right-0 w-[1px] bg-white transition-all duration-100"
          style={{ height: `${count}%` }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* hooks                                                               */
/* ------------------------------------------------------------------ */

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "span";
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const Comp = Tag as any;
  return (
    <Comp
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------ */
/* data                                                               */
/* ------------------------------------------------------------------ */

const profile = {
  name: "Varun Kumar H G",
  first: "Varun",
  last: "Kumar",
  role: "Data Analyst",
  location: "Ballari, Karnataka",
  phone: "+91 63622 48382",
  email: "varunvaruvk@gmail.com",
  linkedin: "https://www.linkedin.com/in/varunkumar-data-analyst",
  github: "https://github.com/Varun123456vk",
  headline:
    "Aspiring Data Analyst with hands-on internship experience building Power BI / Tableau dashboards and automating SQL workflows. Delivered 20% faster reporting cycles and 30% reduction in manual effort at Carvita Technologies.",
};

const ticker = [
  "90,000+ loan applications analysed",
  "17 IPL seasons modelled end-to-end",
  "3,800+ mobile sales transactions profiled",
  "20% faster reporting at Carvita",
  "30% cut in manual SQL effort",
  "3+ end-to-end analytics projects",
];

const heroMetrics = [
  { k: "Records analysed", v: "90K+", sub: "across 3 projects" },
  { k: "Reporting speed", v: "+20%", sub: "Carvita intern" },
  { k: "Manual effort", v: "−30%", sub: "SQL automation" },
  { k: "CGPA · MCA", v: "8.7", sub: "BITM, Ballari" },
];

const skills = [
  { group: "Programming", items: ["Python", "SQL (MySQL)"] },
  { group: "Data Analytics", items: ["Pandas", "NumPy", "Data Cleaning", "EDA", "Statistical Analysis", "Data Validation"] },
  { group: "Visualization", items: ["Power BI (DAX, Modeling)", "Tableau", "Matplotlib", "Seaborn"] },
  { group: "Tools", items: ["Advanced Excel", "Pivot Tables", "VLOOKUP", "Google Sheets", "Git / GitHub"] },
  { group: "Cloud (pursuing)", items: ["AWS S3", "Redshift", "Athena", "Glue", "Snowflake"] },
  { group: "Soft Skills", items: ["Analytical Thinking", "Teamwork", "Time Management", "Data Presentation", "Report Writing"] },
];

const marqueeItems = [
  "PYTHON", "SQL", "POWER BI", "TABLEAU", "PANDAS", "NUMPY",
  "DAX", "EDA", "EXCEL", "MATPLOTLIB", "SEABORN", "SNOWFLAKE",
];

const experience = {
  role: "Data Analyst Intern",
  company: "Carvita Technologies Pvt Ltd",
  place: "Bengaluru",
  period: "Jul 2025 — Oct 2025",
  bullets: [
    "Designed Power BI and Tableau dashboards that reduced reporting turnaround time by 20%.",
    "Partnered with senior analysts to streamline workflows, improving data accuracy in weekly reports.",
    "Automated SQL queries for KPI generation, cutting manual effort by 30%.",
    "Collaborated with senior analysts to improve reporting workflows and performance metrics.",
  ],
};

const education = [
  {
    school: "Ballari Institute of Technology (BITM)",
    degree: "Master's in Computer Application",
    cgpa: "8.7",
    period: "Nov 2025 — Oct 2027",
    place: "Ballari, Karnataka",
  },
  {
    school: "Govt Technology Management College (SGRCM)",
    degree: "Bachelor's in Computer Application",
    cgpa: "8.3",
    period: "Jul 2021 — Oct 2024",
    place: "Ballari, Karnataka",
  },
];

const certifications = [
  { name: "Data Analytics", issuer: "Fortune Cloud Technologies, Bengaluru" },
  { name: "Data Analytics Job Simulation", issuer: "Deloitte Australia · Forage" },
  { name: "Power BI", issuer: "Microsoft · Simplilearn" },
  { name: "Data Visualization with Python", issuer: "IBM · Cognitive Class" },
];

type Project = {
  id: string;
  title: string;
  stack: string[];
  summary: string;
  bullets: string[];
  viz: "bars" | "donut" | "line";
  vizMeta: { label: string; value?: number; data?: number[]; caption?: string };
  stats: { k: string; v: string }[];
  github?: string;
};

const projects: Project[] = [
  {
    id: "01",
    title: "Bank Loan Analysis",
    stack: ["SQL", "Tableau"],
    summary:
      "Interactive dashboards analysing 90,000+ loan applications — borrower demographics, loan purpose and loan quality.",
    bullets: [
      "Built interactive dashboards analysing 90,000+ loan applications.",
      "Identified trends in borrower demographics, loan purpose and loan quality.",
      "Improved reporting efficiency by 15%.",
    ],
    viz: "bars",
    vizMeta: {
      label: "Loan quality mix",
      data: [38, 52, 64, 71, 58, 82, 90, 76, 68, 84],
      caption: "distribution by segment",
    },
    stats: [
      { k: "Records", v: "90K+" },
      { k: "Efficiency", v: "+15%" },
      { k: "Views", v: "4" },
    ],
    github: "https://github.com/Varun123456vk/Bank-Loan-Dashboard",
  },
  {
    id: "02",
    title: "IPL Performance 2008 — 2024",
    stack: ["Power BI (DAX)", "Excel", "Statistics"],
    summary:
      "Multi-season dashboard covering 17 seasons and 950+ matches — season winners, venue trends, top scorers and toss outcomes.",
    bullets: [
      "Used Power Query for cleaning, transformation and modelling.",
      "Visualised KPIs: winners, venue trends, top run-scorers, match outcomes.",
      "Toss-winning teams had a 52% win rate, with venue as a key decider.",
    ],
    viz: "donut",
    vizMeta: { label: "Toss-win win rate", value: 52, caption: "across 17 seasons" },
    stats: [
      { k: "Seasons", v: "17" },
      { k: "Matches", v: "950+" },
      { k: "Toss edge", v: "52%" },
    ],
  },
  {
    id: "03",
    title: "Mobile Sales Analysis",
    stack: ["Pandas", "Power BI (DAX)"],
    summary:
      "E-commerce sales analysis across 3,800+ transactions — brand performance, regional buying patterns and marketing-driven trends.",
    bullets: [
      "Analysed 3,800+ transactions to surface brand and regional signals.",
      "Identified marketing-driven trends across brand and model.",
      "Dynamic filters enabled 15.7% faster insight delivery.",
    ],
    viz: "line",
    vizMeta: {
      label: "Monthly revenue index",
      data: [22, 34, 28, 46, 58, 52, 67, 74, 69, 83, 78, 92],
      caption: "indexed to base month",
    },
    stats: [
      { k: "Txns", v: "3.8K+" },
      { k: "Insight speed", v: "+15.7%" },
      { k: "Filters", v: "3D" },
    ],
    github: "https://github.com/Varun123456vk/Mobile-Sales-Dashboard",
  },
];

/* ------------------------------------------------------------------ */
/* visual primitives                                                   */
/* ------------------------------------------------------------------ */

function AnimatedBars({ data, active }: { data: number[]; active: boolean }) {
  const max = Math.max(...data);
  return (
    <div className="bar-group flex h-32 items-end gap-1.5">
      {data.map((v, i) => (
        <div
          key={i}
          className="bar flex-1 bg-white/55"
          style={{
            height: active ? `${(v / max) * 100}%` : "2%",
            transitionDelay: `${i * 60}ms`,
          }}
        />
      ))}
    </div>
  );
}

function AnimatedDonut({ value, active }: { value: number; active: boolean }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = active ? c * (1 - value / 100) : c;
  return (
    <div className="relative h-36 w-36">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
        <circle
          className="donut-prog"
          cx="60"
          cy="60"
          r={r}
          stroke="#ffffff"
          strokeWidth="2"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="butt"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-semibold tracking-tight text-white">{value}%</span>
        <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-neutral-500">win rate</span>
      </div>
    </div>
  );
}

function AnimatedLine({ data, active }: { data: number[]; active: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const w = 100;
  const h = 40;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / (max - min || 1)) * (h - 4) - 2;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-32 w-full">
      <polyline
        className="line-prog"
        points={pts}
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.6"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={active ? 0 : 1}
      />
      <polyline
        points={pts}
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.4"
        vectorEffect="non-scaling-stroke"
      />
      {active &&
        data.map((v, i) => {
          const x = (i / (data.length - 1)) * w;
          const y = h - ((v - min) / (max - min || 1)) * (h - 4) - 2;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="0.8"
              fill="#ffffff"
              style={{ opacity: active ? 1 : 0, transition: `opacity 0.4s ease ${0.6 + i * 0.06}s` }}
            />
          );
        })}
    </svg>
  );
}

function ProjectRow({ p, idx }: { p: Project; idx: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const [hover, setHover] = useState(false);
  return (
    <Reveal delay={idx * 80}>
      <article
        ref={ref}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="group relative grid gap-8 border border-white/10 bg-black/40 p-6 transition-colors hover:border-white/30 hover:bg-white/[0.02] sm:p-8 lg:grid-cols-[auto_1.3fr_1fr] lg:gap-10"
      >
        <div className="flex items-start justify-between lg:flex-col lg:justify-start lg:gap-8">
          <div>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-neutral-500">Project</p>
            <p className="mt-1 font-display text-5xl font-semibold tracking-tight text-white/30 transition-colors group-hover:text-white">
              {p.id}
            </p>
          </div>
          <div className="hidden lg:block">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-neutral-500">Stack</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="border border-white/15 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-neutral-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">{p.title}</h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-400">{p.summary}</p>
          <ul className="mt-6 space-y-2.5">
            {p.bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-sm leading-7 text-neutral-300">
                <span className="mt-2 h-1 w-1 flex-shrink-0 bg-white/60" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-px border border-white/10 bg-white/10">
            {p.stats.map((s) => (
              <div key={s.k} className="bg-black px-4 py-3">
                <p className="font-display text-2xl font-semibold tracking-tight text-white">{s.v}</p>
                <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.25em] text-neutral-500">{s.k}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between border border-white/10 bg-black/60 p-5">
          <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.28em] text-neutral-500">
            <span className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 rounded-full ${inView ? "bg-white" : "bg-neutral-600"}`} />
              {p.vizMeta.label}
            </span>
            <span>{p.viz}</span>
          </div>

          <div className="my-5">
            {p.viz === "bars" && p.vizMeta.data && <AnimatedBars data={p.vizMeta.data} active={inView} />}
            {p.viz === "donut" && p.vizMeta.value !== undefined && (
              <div className="flex justify-center py-2">
                <AnimatedDonut value={p.vizMeta.value} active={inView} />
              </div>
            )}
            {p.viz === "line" && p.vizMeta.data && <AnimatedLine data={p.vizMeta.data} active={inView} />}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[0.58rem] uppercase tracking-[0.25em] text-neutral-500">
            <span>{p.vizMeta.caption}</span>
            <div className="flex items-center gap-3">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-white transition-colors hover:text-neutral-300"
                  onClick={(e) => e.stopPropagation()}
                >
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span>GitHub</span>
                </a>
              )}
              <span className={hover ? "text-white" : ""}>{hover ? "view →" : `#${p.id}`}</span>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function SectionTag({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.4em] text-neutral-500">
      <span className="text-white">[{index}]</span>
      <span className="h-px w-10 bg-neutral-700" />
      <span>{label}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* main                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [clock, setClock] = useState("");
  const [progress, setProgress] = useState(0);
  const [tickerIdx, setTickerIdx] = useState(0);

  useEffect(() => {
    if (isLoading) return;

    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const c = window.setInterval(tick, 1000);

    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const t = window.setInterval(() => setTickerIdx((i) => (i + 1) % ticker.length), 2600);

    return () => {
      window.clearInterval(c);
      window.clearInterval(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isLoading]);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-black text-neutral-200">
      {/* ambient */}
      <div className="ambient">
        <div className="ambient-grid" />
        <div className="ambient-sweep" />
        <div className="ambient-vignette" />
        <div className="ambient-noise" />
      </div>

      {/* top progress */}
      <div className="fixed left-0 top-0 z-50 h-[2px] w-full bg-transparent">
        <div className="h-full bg-white transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
      </div>

      {/* scroll HUD */}
      <div className="fixed bottom-6 left-6 z-40 hidden font-mono text-[0.62rem] uppercase tracking-[0.3em] text-neutral-500 lg:block">
        <div className="flex items-center gap-3">
          <span className="dot-live" />
          <span>scroll</span>
          <span className="text-white">{String(Math.round(progress)).padStart(3, "0")}</span>
          <span>/100</span>
        </div>
      </div>
      <div className="fixed bottom-6 right-6 z-40 hidden font-mono text-[0.62rem] uppercase tracking-[0.3em] text-neutral-500 lg:block">
        <span className="text-white">{clock}</span> <span>IST</span>
      </div>

      {/* header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-[88vw] items-center justify-between py-4">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-white/30 font-mono text-[0.7rem] font-medium text-white">
              VK
            </span>
            <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.35em] text-neutral-400 sm:block">
              Varun Kumar<span className="text-neutral-600"> / DA</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 font-mono text-[0.68rem] uppercase tracking-[0.3em] text-neutral-400 md:flex">
            <a className="ul-anim transition hover:text-white" href="#about">About</a>
            <a className="ul-anim transition hover:text-white" href="#work">Work</a>
            <a className="ul-anim transition hover:text-white" href="#skills">Skills</a>
            <a className="ul-anim transition hover:text-white" href="#resume">Resume</a>
            <a className="ul-anim transition hover:text-white" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.3em] text-neutral-400">
            <span className="dot-live" />
            <span className="hidden sm:inline">Open to roles</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[88vw]">
        {/* ---------- HERO ---------- */}
        <section id="home" className="flex min-h-screen flex-col justify-between pb-12 pt-28">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 font-mono text-[0.68rem] uppercase tracking-[0.35em] text-neutral-500">
                <span className="flex items-center gap-3">
                  <span className="text-white">{profile.role}</span>
                  <span className="text-neutral-700">/</span>
                  <span>{profile.location}</span>
                </span>
                <span>Portfolio · Edition 2026</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-10 font-display text-[clamp(3.2rem,13vw,12.5rem)] font-semibold uppercase leading-[0.82] tracking-[-0.055em] text-white">
                {profile.first}
                <br />
                {profile.last}{" "}
                <span className="text-stroke-thin">H G</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-10 grid gap-10 border-t border-white/10 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                <p className="max-w-xl text-base leading-8 text-neutral-300">
                  I build <span className="text-white">Power BI &amp; Tableau dashboards</span>, automate{" "}
                  <span className="text-white">SQL workflows</span>, and turn raw data into decisions.
                  At Carvita I shipped reports <span className="text-white">20% faster</span> and cut
                  manual effort by <span className="text-white">30%</span>. Now seeking a full-time
                  Data Analyst role.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#work"
                    className="group relative overflow-hidden border border-white bg-white px-6 py-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-black transition-colors hover:text-white"
                  >
                    <span className="relative z-10">View Work →</span>
                    <span className="absolute inset-0 -z-0 translate-y-full bg-black transition-transform duration-500 ease-out group-hover:translate-y-0" />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="border border-white/25 px-6 py-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-white transition-colors hover:border-white"
                  >
                    Say hello
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ticker + metrics */}
          <Reveal delay={220}>
            <div className="mt-14 border border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-neutral-500">
                <span className="flex items-center gap-3">
                  <span className="text-white">live</span>
                  <span className="h-px w-6 bg-neutral-700" />
                  <span>signal</span>
                </span>
                <span>{String(tickerIdx + 1).padStart(2, "0")} / {String(ticker.length).padStart(2, "0")}</span>
              </div>
              <div className="flex min-h-[56px] items-center overflow-hidden px-5 py-4">
                <p
                  key={tickerIdx}
                  className="ticker-line font-serif-i text-2xl italic text-white sm:text-3xl"
                  style={{ animation: "tickerIn 0.7s cubic-bezier(0.16,1,0.3,1)" }}
                >
                  {ticker[tickerIdx]}
                </p>
              </div>
              <style>{`
                @keyframes tickerIn {
                  from { opacity: 0; transform: translateY(14px); filter: blur(4px); }
                  to   { opacity: 1; transform: translateY(0);   filter: blur(0); }
                }
              `}</style>
            </div>

            <div className="grid grid-cols-2 border-l border-r border-b border-white/10 md:grid-cols-4">
              {heroMetrics.map((m, i) => (
                <div
                  key={m.k}
                  className={`border-white/10 px-5 py-6 ${i % 2 !== 0 ? "border-l" : ""} ${
                    i >= 2 ? "border-t md:border-t-0" : ""
                  } ${i !== 0 ? "md:border-l" : ""}`}
                >
                  <p className="font-display text-4xl font-semibold tracking-tight text-white">{m.v}</p>
                  <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.25em] text-neutral-500">
                    {m.k}
                  </p>
                  <p className="mt-1 text-xs text-neutral-600">{m.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      </main>

      {/* ---------- MARQUEE ---------- */}
      <div className="relative z-10 border-y border-white/10 bg-black py-5">
        <div className="marquee-track flex items-center gap-8 whitespace-nowrap font-mono text-sm uppercase tracking-[0.4em] text-neutral-500">
          {[...marqueeItems, ...marqueeItems].map((it, i) => (
            <span key={`${it}-${i}`} className="flex items-center gap-8">
              <span className={i % 4 === 0 ? "text-white" : ""}>{it}</span>
              <span className="text-white/25">✦</span>
            </span>
          ))}
        </div>
      </div>

      <main className="relative z-10 mx-auto max-w-[88vw]">
        {/* ---------- ABOUT ---------- */}
        <section id="about" className="border-b border-white/10 py-28">
          <Reveal>
            <SectionTag index="01" label="About" />
          </Reveal>
          <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,5.2vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-white">
                Numbers first.
                <br />
                <span className="font-serif-i font-normal normal-case text-stroke">decisions</span> always.
              </h2>
            </Reveal>
            <Reveal delay={120} className="space-y-6 text-neutral-400">
              <p className="text-lg leading-8 text-neutral-200">{profile.headline}</p>
              <p className="leading-8">
                My work spans the full analytics loop — from cleaning ambiguous source files in Python and
                SQL, through exploratory analysis, to presentation-ready dashboards in Power BI and Tableau
                that non-technical stakeholders can actually act on.
              </p>
              <p className="leading-8">
                I care as much about the <span className="text-white">question</span> as the chart.
                A dashboard is only as useful as the decision it unlocks.
              </p>
            </Reveal>
          </div>

          {/* experience */}
          <Reveal delay={80}>
            <div className="mt-16 border border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-neutral-500">
                <span>Experience</span>
                <span>{experience.period}</span>
              </div>
              <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
                <div>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-neutral-500">Role</p>
                  <h3 className="mt-3 font-display text-3xl font-medium tracking-tight text-white">
                    {experience.role}
                  </h3>
                  <p className="mt-2 text-neutral-300">
                    {experience.company}
                    <span className="text-neutral-600"> — {experience.place}</span>
                  </p>
                </div>
                <ul className="space-y-4">
                  {experience.bullets.map((b, i) => (
                    <li key={i} className="flex gap-4 text-sm leading-7 text-neutral-300">
                      <span className="mt-2 font-mono text-[0.65rem] text-neutral-600">
                        0{i + 1}
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* education */}
          <div className="mt-8 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
            {education.map((ed, i) => (
              <Reveal key={ed.school} delay={i * 90} className="bg-black">
                <div className="h-full p-8">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-neutral-500">
                      Education 0{i + 1}
                    </p>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-neutral-500">
                      {ed.period}
                    </p>
                  </div>
                  <h4 className="mt-5 font-display text-xl font-medium tracking-tight text-white">
                    {ed.school}
                  </h4>
                  <p className="mt-2 text-sm text-neutral-400">{ed.degree}</p>
                  <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-neutral-500">
                      CGPA
                    </span>
                    <span className="font-display text-3xl font-semibold tracking-tight text-white">
                      {ed.cgpa}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-neutral-600">{ed.place}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- WORK ---------- */}
        <section id="work" className="border-b border-white/10 py-28">
          <Reveal>
            <SectionTag index="02" label="Selected Work" />
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-10 max-w-4xl font-display text-[clamp(2rem,5.2vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-white">
              Three projects.
              <br />
              <span className="font-serif-i font-normal normal-case text-stroke">ninety-thousand</span>{" "}
              rows. Real outcomes.
            </h2>
          </Reveal>

          <div className="mt-16 space-y-6">
            {projects.map((p, idx) => (
              <ProjectRow key={p.id} p={p} idx={idx} />
            ))}
          </div>
        </section>

        {/* ---------- SKILLS ---------- */}
        <section id="skills" className="border-b border-white/10 py-28">
          <Reveal>
            <SectionTag index="03" label="Toolkit" />
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-10 max-w-4xl font-display text-[clamp(2rem,5.2vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-white">
              The stack behind
              <br />
              <span className="font-serif-i font-normal normal-case text-stroke">every dashboard.</span>
            </h2>
          </Reveal>

          <div className="mt-14 border-t border-white/10">
            {skills.map((grp, i) => (
              <Reveal key={grp.group} delay={i * 50}>
                <div className="group grid gap-6 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.02] sm:grid-cols-[220px_1fr] sm:gap-10">
                  <div className="flex items-baseline justify-between sm:flex-col sm:items-start sm:justify-start sm:gap-2">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-neutral-500">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-display text-xl font-medium tracking-tight text-white">{grp.group}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {grp.items.map((it) => (
                      <span
                        key={it}
                        className="cursor-default border border-white/15 bg-white/[0.02] px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-neutral-300 transition-colors hover:border-white hover:bg-white hover:text-black"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* certifications */}
          <div className="mt-16 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 70} className="bg-black">
                <div className="flex h-full items-start justify-between gap-6 p-6">
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-neutral-500">
                      Cert 0{i + 1}
                    </p>
                    <h4 className="mt-3 font-display text-lg font-medium tracking-tight text-white">
                      {c.name}
                    </h4>
                  </div>
                  <p className="text-right text-xs leading-6 text-neutral-500">{c.issuer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- RESUME ---------- */}
        <section id="resume" className="border-b border-white/10 py-28">
          <Reveal>
            <SectionTag index="04" label="Resume" />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,5.2vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-white">
                One page.
                <br />
                <span className="font-serif-i font-normal normal-case text-stroke">every</span> data point.
              </h2>
              <p className="mt-8 max-w-md text-base leading-8 text-neutral-400">
                The full breakdown — experience, education, skills, projects and
                certifications, formatted for hiring managers. Download the PDF or
                preview it in a new tab.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="./Varun_Data_Analyst.pdf"
                  download="Varun_Data_Analyst.pdf"
                  className="group relative overflow-hidden border border-white bg-white px-6 py-3.5 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-black transition-colors hover:text-white"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                    </svg>
                    Download PDF
                  </span>
                  <span className="absolute inset-0 -z-0 translate-y-full bg-black transition-transform duration-500 ease-out group-hover:translate-y-0" />
                </a>
                <a
                  href="./Varun_Data_Analyst.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-white transition-colors hover:border-white"
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Preview
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-px border border-white/10 bg-white/10">
                {[
                  { k: "Format", v: "PDF" },
                  { k: "Pages", v: "01" },
                  { k: "Updated", v: "2026" },
                ].map((m) => (
                  <div key={m.k} className="bg-black px-4 py-4">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.25em] text-neutral-500">
                      {m.k}
                    </p>
                    <p className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
                      {m.v}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Resume preview card */}
            <Reveal delay={120}>
              <div className="group relative border border-white/10 bg-white/[0.02] p-8 transition-all hover:border-white/25 hover:bg-white/[0.04]">
                {/* Corner labels */}
                <div className="absolute left-4 top-4 font-mono text-[0.55rem] uppercase tracking-[0.3em] text-neutral-600">
                  CV / 001
                </div>
                <div className="absolute right-4 top-4 font-mono text-[0.55rem] uppercase tracking-[0.3em] text-neutral-600">
                  A4 · PDF
                </div>

                {/* Document mock */}
                <div className="mt-8 border border-white/15 bg-black/60 p-6">
                  <div className="border-b border-white/10 pb-4">
                    <p className="font-display text-2xl font-semibold tracking-tight text-white">
                      Varun Kumar H G
                    </p>
                    <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-neutral-500">
                      Data Analyst · Ballari, Karnataka
                    </p>
                  </div>

                  <div className="mt-4 space-y-3">
                    {[
                      { label: "Experience", value: "Carvita Technologies · Intern" },
                      { label: "Education", value: "MCA · BITM · CGPA 8.7" },
                      { label: "Skills", value: "Python · SQL · Power BI · Tableau" },
                      { label: "Projects", value: "3 end-to-end analytics case studies" },
                    ].map((row) => (
                      <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-2">
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.25em] text-neutral-500">
                          {row.label}
                        </span>
                        <span className="text-right text-xs text-neutral-300">{row.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Simulated content lines */}
                  <div className="mt-5 space-y-1.5">
                    {[100, 92, 88, 96, 76, 84, 90, 68].map((w, i) => (
                      <div
                        key={i}
                        className="h-[3px] bg-white/15"
                        style={{ width: `${w}%` }}
                      />
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.25em] text-neutral-600">
                      Page 01 / 01
                    </span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.25em] text-white">
                      ✦ 2026
                    </span>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="rounded-none border border-white bg-black/80 px-5 py-3 backdrop-blur-sm">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.35em] text-white">
                      Click download →
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section id="contact" className="py-28">
          <Reveal>
            <SectionTag index="05" label="Contact" />
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-10 font-display text-[clamp(2.6rem,9vw,8rem)] font-semibold uppercase leading-[0.85] tracking-[-0.05em] text-white">
              Let's turn your
              <br />
              <span className="font-serif-i font-normal normal-case text-stroke">spreadsheet</span> into a
              <br />
              decision.
            </h2>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-10 max-w-2xl text-base leading-8 text-neutral-400">
              Actively seeking full-time Data Analyst roles and collaborations in dashboarding,
              reporting, SQL automation, and exploratory analysis. Available immediately.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
                { label: "LinkedIn", value: "/in/varunkumar-data-analyst", href: "https://www.linkedin.com/in/varunkumar-data-analyst" },
                { label: "GitHub", value: "@Varun123456vk", href: "https://github.com/Varun123456vk" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group relative flex flex-col justify-between overflow-hidden bg-black p-7 transition-colors hover:bg-white hover:text-black"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-neutral-600 group-hover:text-black/60">
                      {link.label}
                    </p>
                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </div>
                  <p className="mt-10 break-all text-sm text-white group-hover:text-black">{link.value}</p>
                </a>
              ))}
            </div>
          </Reveal>

          {/* closing signature */}
          <Reveal delay={240}>
            <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
              <span>© 2026 — Varun Kumar H G</span>
              <span className="font-serif-i text-base normal-case tracking-normal text-neutral-400 italic">
                built with intent, in Ballari.
              </span>
              <span>Data Analyst · MCA @ BITM</span>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
