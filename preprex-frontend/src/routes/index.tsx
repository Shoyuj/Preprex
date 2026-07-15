import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

const API = "http://localhost:8080/api";

const CATEGORY_META: Record<string, { color: string; pill: string }> = {
  DSA:             { color: "bg-primary text-cream",   pill: "bg-primary/10 text-primary border-primary/30" },
  "System Design": { color: "bg-accent text-cream",    pill: "bg-accent/10 text-accent border-accent/30" },
  Backend:         { color: "bg-rust text-cream",      pill: "bg-rust/10 text-rust border-rust/30" },
  Database:        { color: "bg-olive text-cream",     pill: "bg-olive/10 text-olive border-olive/30" },
  Default:         { color: "bg-muted text-foreground",pill: "bg-muted text-muted-foreground border-border" },
};
const cm = (c: string) => CATEGORY_META[c] ?? CATEGORY_META.Default;

type Topic       = { id: number; name: string; category: string; requiredLevel: number };
type Session     = { id: number; topic: Topic; recommendedHours: number; gapScore: number; done?: boolean };
type ProgressRow = { topic: string; category: string; currentLevel: number; requiredLevel: number; gapPercent: number };
type SetupRow    = { topicName: string; category: string; requiredLevel: number; currentLevel: number };

function GapBar({ current, required }: { current: number; required: number }) {
  const pct = Math.min(100, Math.round((current / required) * 100));
  const bar = pct >= 80 ? "bg-olive" : pct >= 50 ? "bg-mustard" : "bg-primary";
  return (
    <div className="mt-2">
      <div className="flex justify-between font-mono-retro text-[9px] uppercase tracking-widest text-muted-foreground mb-1.5">
        <span>Level {current} / {required}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 bg-muted border border-foreground/20 overflow-hidden">
        <div className={`h-full ${bar} transition-all duration-700`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Index() {
  const setupRef   = useRef<HTMLElement>(null);
  const planRef    = useRef<HTMLElement>(null);
  const progressRef= useRef<HTMLElement>(null);

  const [rows, setRows]         = useState<SetupRow[]>([
    { topicName: "DSA - Trees",   category: "DSA",           requiredLevel: 4, currentLevel: 1 },
    { topicName: "DSA - Graphs",  category: "DSA",           requiredLevel: 4, currentLevel: 2 },
    { topicName: "System Design", category: "System Design", requiredLevel: 4, currentLevel: 1 },
    { topicName: "Spring Boot",   category: "Backend",       requiredLevel: 3, currentLevel: 3 },
    { topicName: "SQL",           category: "Database",      requiredLevel: 3, currentLevel: 2 },
  ]);
  const [plan, setPlan]         = useState<Session[]>([]);
  const [progress, setProgress] = useState<ProgressRow[]>([]);
  const [hours, setHours]       = useState(4);
  const [setupDone, setSetupDone] = useState(false);
  const [loading, setLoading]   = useState(false);

  const updateRow = (i: number, field: keyof SetupRow, val: string | number) =>
    setRows(rows.map((r, idx) => (idx === i ? { ...r, [field]: val } : r)));

  const fetchPlan = async (h = hours) => {
    const res  = await fetch(`${API}/today?hours=${h}`);
    const data = await res.json();
    setPlan(data.map((s: Session) => ({ ...s, done: false })));
  };

  const fetchProgress = async () => {
    const res = await fetch(`${API}/progress`);
    setProgress(await res.json());
  };

  // Try loading existing data on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API}/progress`);
        const data = await res.json();
        if (data.length > 0) {
          setProgress(data);
          await fetchPlan();
          setSetupDone(true);
        }
      } catch { /* no data yet */ }
    })();
  }, []);

  useEffect(() => {
    if (setupDone) fetchPlan(hours);
  }, [hours]);

  const handleSetup = async () => {
    setLoading(true);
    await fetch(`${API}/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rows),
    });
    await fetchPlan();
    await fetchProgress();
    setLoading(false);
    setSetupDone(true);
    setTimeout(() => planRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleComplete = async (id: number) => {
    await fetch(`${API}/complete/${id}`, { method: "POST" });
    setPlan(plan.map(s => s.id === id ? { ...s, done: true } : s));
    await fetchProgress();
  };

  const scrollTo = (ref: React.RefObject<HTMLElement | null>) =>
    ref.current?.scrollIntoView({ behavior: "smooth" });

  const done    = plan.filter(s => s.done).length;
  const total   = plan.reduce((s, p) => s + p.recommendedHours, 0);
  const allDone = plan.length > 0 && done === plan.length;
  const overall = progress.length
    ? Math.round(progress.reduce((s, p) => s + p.gapPercent, 0) / progress.length)
    : 0;
  const categories = [...new Set(progress.map(p => p.category))];

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Nav ──────────────────────────────────────────────────────────── */}
      <nav className="border-b-2 border-foreground sticky top-0 z-50 bg-background">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-7 bg-primary border-2 border-foreground grid place-items-center shadow-brutal-sm">
              <div className="size-2 bg-cream rounded-full" />
            </div>
            <span className="font-display text-2xl font-black tracking-tight">Preprex</span>
          </div>
          <div className="hidden md:flex gap-8 font-mono-retro text-[11px] uppercase tracking-[0.2em]">
            <button onClick={() => scrollTo(setupRef)}    className="hover:text-primary transition-colors">Setup</button>
            <button onClick={() => scrollTo(planRef)}     className="hover:text-primary transition-colors">Today</button>
            <button onClick={() => scrollTo(progressRef)} className="hover:text-primary transition-colors">Progress</button>
          </div>
          <button
            onClick={() => scrollTo(setupRef)}
            className="px-4 py-2 bg-foreground text-cream font-mono-retro text-xs uppercase tracking-widest border-2 border-foreground shadow-brutal-sm hover:bg-primary hover:-translate-y-0.5 transition-all"
          >
            Start prep
          </button>
        </div>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <header className="relative border-b-2 border-foreground overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-mustard border-2 border-foreground shadow-brutal-sm mb-8">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono-retro text-[10px] uppercase tracking-[0.25em]">Placement Season 2026</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[0.95] tracking-tight text-balance">
              Placement prep,{" "}
              <span className="italic text-primary">on autopilot.</span>
            </h1>
            <p className="mt-8 max-w-[52ch] text-lg text-foreground/75 leading-relaxed">
              Stop deciding what to study every morning. Rate yourself on each topic
              <em className="font-display"> once</em>, and Preprex builds a daily plan
              that adapts as you grow.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo(setupRef)}
                className="px-7 py-4 bg-primary text-cream font-mono-retro text-sm font-bold uppercase tracking-widest border-2 border-foreground shadow-brutal hover:-translate-y-0.5 transition-transform"
              >
                Build my plan →
              </button>
              <button
                onClick={() => scrollTo(planRef)}
                className="px-7 py-4 bg-cream font-mono-retro text-sm font-bold uppercase tracking-widest border-2 border-foreground shadow-brutal-sm hover:-translate-y-0.5 transition-transform"
              >
                See today's plan
              </button>
            </div>
            <div className="mt-10 flex gap-8 font-mono-retro text-[11px] uppercase tracking-widest text-foreground/60">
              <span>◇ Gap-weighted</span>
              <span>◇ Adaptive daily</span>
              <span>◇ Telegram alerts</span>
            </div>
          </div>

          {/* Mock card */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-teal-retro/30 border-2 border-foreground rotate-2" aria-hidden />
            <div className="relative bg-card border-2 border-foreground shadow-brutal p-6">
              <div className="flex items-center justify-between pb-4 border-b-2 border-dashed border-foreground/30">
                <div>
                  <div className="font-mono-retro text-[10px] uppercase tracking-widest text-foreground/60">Today's sessions</div>
                  <div className="font-display text-xl font-black mt-0.5">Your daily plan</div>
                </div>
                <div className="font-mono-retro text-xs bg-mustard border-2 border-foreground px-2 py-1">4h total</div>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  { title: "DSA - Trees",   tag: "DSA",           hours: "2h", accent: "bg-primary text-cream" },
                  { title: "System Design", tag: "System Design", hours: "1.5h", accent: "bg-accent text-cream" },
                  { title: "SQL",           tag: "Database",      hours: "0.5h", accent: "bg-olive text-cream" },
                ].map(r => (
                  <div key={r.title} className="flex items-center gap-3 border-2 border-foreground p-3 bg-cream">
                    <div className="w-5 h-5 border-2 border-foreground flex-shrink-0" />
                    <div className="flex-1 font-display font-bold text-sm">{r.title}</div>
                    <span className={`font-mono-retro text-[9px] uppercase tracking-widest px-1.5 py-0.5 ${r.accent}`}>{r.tag}</span>
                    <span className="font-display font-black text-base">{r.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-balance">
              Three steps.<br />Then just <em className="text-primary">show up</em>.
            </h2>
            <span className="font-mono-retro text-xs uppercase tracking-widest text-foreground/50">// The Method</span>
          </div>
          <div className="grid md:grid-cols-3 border-2 border-foreground bg-card">
            {[
              { n: "01", t: "Rate yourself",    d: "Score your comfort across DSA, Backend, System Design, and more. Ten minutes, one time.", bg: "" },
              { n: "02", t: "We plan the days", d: "Preprex weighs weak spots, spaced revision, and your available hours into a focused schedule.", bg: "bg-mustard" },
              { n: "03", t: "Study, don't decide", d: "Open the page, do the sessions, mark them done. Miss a day? It quietly reshuffles.", bg: "" },
            ].map((s, i) => (
              <div key={s.n} className={`p-8 md:p-10 ${i < 2 ? "md:border-r-2 border-foreground" : ""} ${s.bg}`}>
                <div className="font-mono-retro text-primary font-bold mb-6">{s.n}</div>
                <h3 className="font-display text-2xl font-black mb-3">{s.t}</h3>
                <p className="text-foreground/75 leading-relaxed text-[15px]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Setup ────────────────────────────────────────────────────────── */}
      <section id="setup" ref={setupRef} className="border-b-2 border-foreground bg-card">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="font-mono-retro text-xs uppercase tracking-widest text-foreground/50">// Step 01</span>
              <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight mt-2">Rate your skills</h2>
              <p className="mt-3 text-foreground/70 max-w-[50ch] leading-relaxed">
                Score yourself 1–5 on each topic. Purple = your level, dark = required. The gap drives your plan.
              </p>
            </div>
            {setupDone && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-olive/20 border-2 border-olive font-mono-retro text-[10px] uppercase tracking-widest text-olive">
                ✓ Plan active — scroll down
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {rows.map((r, i) => (
              <div key={i} className="border-2 border-foreground bg-background p-5 shadow-brutal-sm">
                <div className="flex gap-3 items-center mb-5">
                  <input
                    className="flex-1 bg-transparent font-display font-bold text-base outline-none text-foreground"
                    value={r.topicName}
                    onChange={e => updateRow(i, "topicName", e.target.value)}
                  />
                  <select
                    className="border border-foreground/40 bg-muted font-mono-retro text-[9px] uppercase tracking-widest px-2 py-1 outline-none"
                    value={r.category}
                    onChange={e => updateRow(i, "category", e.target.value)}
                  >
                    {["DSA","System Design","Backend","Database"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="font-mono-retro text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Your level</div>
                    <div className="flex gap-1.5">
                      {[1,2,3,4,5].map(n => (
                        <button
                          key={n}
                          onClick={() => updateRow(i, "currentLevel", n)}
                          className={`w-7 h-7 border-2 border-foreground font-mono-retro text-xs font-bold transition-all
                            ${r.currentLevel >= n ? "bg-primary text-cream" : "bg-cream text-muted-foreground hover:bg-mustard/30"}`}
                        >{n}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-retro text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Required</div>
                    <div className="flex gap-1.5">
                      {[1,2,3,4,5].map(n => (
                        <button
                          key={n}
                          onClick={() => updateRow(i, "requiredLevel", n)}
                          className={`w-7 h-7 border-2 border-foreground font-mono-retro text-xs font-bold transition-all
                            ${r.requiredLevel >= n ? "bg-foreground text-cream" : "bg-cream text-muted-foreground hover:bg-muted"}`}
                        >{n}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => setRows([...rows, { topicName: "New topic", category: "DSA", requiredLevel: 4, currentLevel: 1 }])}
              className="px-6 py-3 border-2 border-dashed border-foreground/40 font-mono-retro text-xs uppercase tracking-widest text-muted-foreground hover:border-foreground hover:text-foreground transition-all"
            >
              + Add topic
            </button>
            <button
              onClick={handleSetup}
              disabled={loading}
              className="px-8 py-3 bg-foreground text-cream font-mono-retro text-xs uppercase tracking-widest border-2 border-foreground shadow-brutal hover:-translate-y-0.5 transition-transform disabled:opacity-50"
            >
              {loading ? "Building..." : "Build my plan →"}
            </button>
          </div>
        </div>
      </section>

      {/* ── Today's Plan ─────────────────────────────────────────────────── */}
      <section id="today" ref={planRef} className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="font-mono-retro text-xs uppercase tracking-widest text-foreground/50">// Step 02</span>
              <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight mt-2">Today's plan</h2>
            </div>
            {plan.length > 0 && (
              <div className="flex items-center gap-3">
                <span className="font-mono-retro text-[10px] uppercase tracking-widest text-muted-foreground">Hours</span>
                <div className="flex gap-1">
                  {[2,3,4,5,6].map(h => (
                    <button
                      key={h}
                      onClick={() => setHours(h)}
                      className={`w-8 h-7 border-2 border-foreground font-mono-retro text-xs font-bold transition-all
                        ${hours === h ? "bg-foreground text-cream" : "bg-cream text-muted-foreground hover:bg-mustard/40"}`}
                    >{h}</button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Stat row */}
          {plan.length > 0 && (
            <div className="grid grid-cols-3 border-2 border-foreground mb-8 shadow-brutal-sm">
              {[
                { label: "Tasks",      value: `${done}/${plan.length}`, sub: "completed" },
                { label: "Study time", value: `${total}h`,              sub: "planned today" },
                { label: "Remaining",  value: `${plan.length - done}`,  sub: "sessions left" },
              ].map((s, i) => (
                <div key={s.label} className={`px-6 py-5 ${i < 2 ? "border-r-2 border-foreground" : ""}`}>
                  <div className="font-mono-retro text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1">{s.label}</div>
                  <div className="font-display text-3xl font-black tracking-tight">{s.value}</div>
                  <div className="font-mono-retro text-[9px] text-muted-foreground mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          )}

          {allDone && (
            <div className="mb-6 border-2 border-olive bg-olive/10 px-5 py-3 font-mono-retro text-xs uppercase tracking-widest text-olive flex items-center gap-3">
              <span>✦</span> All done — Telegram will ping you again tomorrow at 8am.
            </div>
          )}

          {plan.length === 0 ? (
            <div className="border-2 border-dashed border-foreground/30 p-16 text-center">
              <div className="font-display text-2xl font-black text-muted-foreground mb-2">No plan yet</div>
              <p className="font-mono-retro text-xs uppercase tracking-widest text-muted-foreground">
                Rate your skills above and hit "Build my plan"
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {plan.map(s => {
                const meta = cm(s.topic.category);
                return (
                  <div
                    key={s.id}
                    className={`flex items-center gap-4 border-2 border-foreground px-5 py-4 bg-card transition-all
                      ${s.done ? "opacity-40" : "hover:shadow-brutal-sm hover:-translate-y-px"}`}
                  >
                    <button
                      onClick={() => handleComplete(s.id)}
                      className={`w-5 h-5 border-2 border-foreground flex-shrink-0 flex items-center justify-center transition-all
                        ${s.done ? "bg-foreground" : "bg-cream hover:bg-mustard/30"}`}
                    >
                      {s.done && <span className="text-cream text-[10px] font-bold">✓</span>}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className={`font-display font-bold text-[15px] ${s.done ? "line-through text-muted-foreground" : ""}`}>
                        {s.topic.name}
                      </div>
                      <div className="font-mono-retro text-[9px] uppercase tracking-widest text-muted-foreground mt-0.5">
                        gap score {s.gapScore}
                      </div>
                    </div>
                    <span className={`font-mono-retro text-[9px] uppercase tracking-widest px-2 py-1 border ${meta.pill}`}>
                      {s.topic.category}
                    </span>
                    <span className="font-display font-black text-xl w-10 text-right">{s.recommendedHours}h</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── Progress ─────────────────────────────────────────────────────── */}
      <section id="progress" ref={progressRef} className="border-b-2 border-foreground bg-card">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="font-mono-retro text-xs uppercase tracking-widest text-foreground/50">// Step 03</span>
              <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight mt-2">Your readiness</h2>
            </div>
            {progress.length > 0 && (
              <div className="border-2 border-foreground px-5 py-3 bg-background shadow-brutal-sm">
                <div className="font-mono-retro text-[9px] uppercase tracking-widest text-muted-foreground">Overall</div>
                <div className="font-display text-3xl font-black">{overall}%</div>
              </div>
            )}
          </div>

          {progress.length === 0 ? (
            <div className="border-2 border-dashed border-foreground/30 p-16 text-center">
              <div className="font-display text-2xl font-black text-muted-foreground mb-2">No data yet</div>
              <p className="font-mono-retro text-xs uppercase tracking-widest text-muted-foreground">
                Complete your setup to see progress here
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {categories.map(c => {
                const topics = progress.filter(p => p.category === c);
                const meta   = cm(c);
                const avg    = Math.round(topics.reduce((s, t) => s + t.gapPercent, 0) / topics.length);
                return (
                  <div key={c}>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`font-mono-retro text-[9px] uppercase tracking-widest px-2 py-1 border border-foreground/30 ${meta.color}`}>
                        {c}
                      </span>
                      <span className="font-mono-retro text-[9px] uppercase tracking-widest text-muted-foreground">avg {avg}%</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {topics.map(t => (
                        <div key={t.topic} className="border-2 border-foreground bg-background px-5 py-4 shadow-brutal-sm">
                          <div className="font-display font-bold text-[15px]">{t.topic}</div>
                          <GapBar current={t.currentLevel} required={t.requiredLevel} />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="bg-foreground text-cream">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="size-5 bg-primary" />
            <span className="font-display font-black text-lg">Preprex</span>
          </div>
          <span className="font-mono-retro text-[10px] uppercase tracking-[0.25em] opacity-70">
            © 2026 · Built for the last-mile grind
          </span>
          <div className="flex gap-6 font-mono-retro text-[10px] uppercase tracking-widest">
            <a href="#" className="hover:text-mustard">GitHub</a>
            <a href="#" className="hover:text-mustard">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
