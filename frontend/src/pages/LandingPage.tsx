import { useNavigate } from "react-router-dom";

function LandingPage() {

    const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-7 bg-primary border-2 border-foreground grid place-items-center shadow-brutal-sm">
              <div className="size-2 bg-cream rounded-full" />
            </div>
            <span className="font-display text-2xl font-black tracking-tight">Preprex</span>
          </div>
          <div className="hidden md:flex gap-8 font-mono-retro text-[11px] uppercase tracking-[0.2em]">
            <a href="#how" className="hover:text-primary transition-colors">How it works</a>
            <a href="#today" className="hover:text-primary transition-colors">Today</a>
            <a href="#topics" className="hover:text-primary transition-colors">Topics</a>
          </div>
          <button className="px-4 py-2 bg-foreground text-cream font-mono-retro text-xs uppercase tracking-widest border-2 border-foreground shadow-brutal-sm hover:bg-primary hover:-translate-y-0.5 transition-all">
            Start prep
          </button>
        </div>
      </nav>

      {/* Hero */}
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
                  onClick={() => navigate("/assessment")}
                  className="px-7 py-4 bg-primary text-cream font-mono-retro text-sm font-bold uppercase tracking-widest border-2 border-foreground shadow-brutal hover:-translate-y-0.5 hover:translate-x-0 transition-transform"
              >
                  Build my plan →
              </button>
              <button className="px-7 py-4 bg-cream font-mono-retro text-sm font-bold uppercase tracking-widest border-2 border-foreground shadow-brutal-sm hover:-translate-y-0.5 transition-transform">
                See a sample
              </button>
            </div>
            <div className="mt-10 flex gap-8 font-mono-retro text-[11px] uppercase tracking-widest text-foreground/60">
              <span>◇ 150+ topics</span>
              <span>◇ Adaptive daily</span>
              <span>◇ No decision fatigue</span>
            </div>
          </div>

          {/* Mock daily plan card */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-teal-retro/30 border-2 border-foreground rotate-2" aria-hidden />
            <div className="relative bg-card border-2 border-foreground shadow-brutal p-6">
              <div className="flex items-center justify-between pb-4 border-b-2 border-dashed border-foreground/30">
                <div>
                  <div className="font-mono-retro text-[10px] uppercase tracking-widest text-foreground/60">Day 14 / 90</div>
                  <div className="font-display text-xl font-black mt-0.5">Tuesday's plan</div>
                </div>
                <div className="font-mono-retro text-xs bg-mustard border-2 border-foreground px-2 py-1">
                  🔥 12
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  { time: "08:00", title: "Linked Lists · Reversal", tag: "DSA", diff: "Hard", accent: "bg-primary text-cream" },
                  { time: "10:30", title: "Probability & Combinatorics", tag: "Aptitude", diff: "Med", accent: "bg-mustard" },
                  { time: "14:00", title: "OS · Process Synchronization", tag: "Core", diff: "Hard", accent: "bg-teal-retro text-cream" },
                  { time: "18:00", title: "STAR method drills", tag: "HR", diff: "Easy", accent: "bg-olive text-cream" },
                ].map((r) => (
                  <div key={r.time} className="flex items-center gap-3 border-2 border-foreground p-3 bg-cream">
                    <div className="font-mono-retro text-xs w-12 shrink-0">{r.time}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold truncate">{r.title}</div>
                      <div className="mt-1 flex gap-1.5">
                        <span className={`text-[9px] font-mono-retro uppercase tracking-widest px-1.5 py-0.5 ${r.accent}`}>{r.tag}</span>
                        <span className="text-[9px] font-mono-retro uppercase tracking-widest px-1.5 py-0.5 border border-foreground/40">{r.diff}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-5 w-full py-3 bg-foreground text-cream font-mono-retro text-xs uppercase tracking-widest border-2 border-foreground">
                Mark day complete
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* How it works */}
      <section id="how" className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight max-w-[18ch] text-balance">
              Three steps.<br/>Then just <em className="text-primary">show up</em>.
            </h2>
            <span className="font-mono-retro text-xs uppercase tracking-widest text-foreground/50">// The Method</span>
          </div>
          <div className="grid md:grid-cols-3 border-2 border-foreground bg-card">
            {[
              { n: "01", t: "Rate yourself", d: "Score your comfort across DSA, Aptitude, CS Core, System Design, and HR. Ten minutes, one time." },
              { n: "02", t: "We plan the days", d: "Preprex weighs weak spots, spaced revision, and your timeline into a focused schedule." },
              { n: "03", t: "Study, don't decide", d: "Open the app, do the day's blocks, close the app. Miss a day? It quietly reshuffles." },
            ].map((s, i) => (
              <div
                key={s.n}
                className={`p-8 md:p-10 ${i < 2 ? "md:border-r-2 border-foreground" : ""} ${i === 1 ? "bg-mustard" : ""}`}
              >
                <div className="font-mono-retro text-primary font-bold mb-6">{s.n}</div>
                <h3 className="font-display text-2xl font-black mb-3">{s.t}</h3>
                <p className="text-foreground/75 leading-relaxed text-[15px]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topic coverage */}
      <section id="topics" className="border-b-2 border-foreground bg-card">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="font-mono-retro text-xs uppercase tracking-widest text-foreground/50">// Coverage</span>
              <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight mt-2">Every topic that gets asked.</h2>
            </div>
            <span className="font-mono-retro text-xs uppercase tracking-widest">v.2026 · 150+ modules</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 border-2 border-foreground">
            {[
              { n: "01", label: "Data Structures", accent: "bg-primary text-cream" },
              { n: "02", label: "Algorithms" },
              { n: "03", label: "Aptitude & QA", accent: "bg-mustard" },
              { n: "04", label: "OS & DBMS" },
              { n: "05", label: "Networking", accent: "bg-teal-retro text-cream" },
              { n: "06", label: "System Design" },
              { n: "07", label: "OOP & Design" },
              { n: "08", label: "Puzzles", accent: "bg-olive text-cream" },
              { n: "09", label: "SQL Drills" },
              { n: "10", label: "HR & Behavioral", accent: "bg-mustard" },
              { n: "11", label: "Resume Review" },
              { n: "12", label: "Mock Interviews", accent: "bg-primary text-cream" },
            ].map((t, i) => (
              <div
                key={t.n}
                className={`aspect-square p-5 flex flex-col justify-between border-foreground ${
                  i % 6 !== 5 ? "border-r-2" : ""
                } ${i < 6 ? "border-b-2" : ""} ${t.accent ?? "bg-cream"}`}
              >
                <span className="font-mono-retro text-[10px] uppercase tracking-widest opacity-70">{t.n}</span>
                <span className="font-display font-black text-lg leading-tight">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Streak / progress */}
      <section id="today" className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-mono-retro text-xs uppercase tracking-widest text-foreground/50">// Consistency engine</span>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight mt-2 text-balance">
              A streak you'll actually <em className="text-primary">keep</em>.
            </h2>
            <p className="mt-6 text-lg text-foreground/75 max-w-[52ch] leading-relaxed">
              Preprex is built for messy college weeks. Skip a day and the plan reflows.
              Nail a week and it dials up the difficulty. The streak is a mirror, not a whip.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              {[
                { k: "12", v: "day streak" },
                { k: "64%", v: "DSA mastery" },
                { k: "42", v: "topics cleared" },
              ].map((s) => (
                <div key={s.v} className="border-2 border-foreground p-4 bg-card shadow-brutal-sm">
                  <div className="font-display text-3xl font-black">{s.k}</div>
                  <div className="font-mono-retro text-[10px] uppercase tracking-widest text-foreground/60 mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Contribution-style grid */}
          <div className="border-2 border-foreground bg-card p-6 shadow-brutal">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-retro text-xs uppercase tracking-widest">Last 90 days</span>
              <div className="flex gap-1 items-center font-mono-retro text-[10px]">
                <span>less</span>
                <div className="size-3 bg-cream border border-foreground" />
                <div className="size-3 bg-mustard/50 border border-foreground" />
                <div className="size-3 bg-mustard border border-foreground" />
                <div className="size-3 bg-primary border border-foreground" />
                <span>more</span>
              </div>
            </div>
            <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1">
              {Array.from({ length: 90 }).map((_, i) => {
                const levels = ["bg-cream", "bg-mustard/40", "bg-mustard", "bg-primary"];
                const seed = (i * 7 + 3) % 11;
                const lvl = seed > 8 ? 3 : seed > 6 ? 2 : seed > 3 ? 1 : 0;
                return <div key={i} className={`aspect-square border border-foreground/60 ${levels[lvl]}`} />;
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="border-b-2 border-foreground bg-teal-retro/20">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <span className="font-mono-retro text-xs uppercase tracking-[0.3em] text-foreground/60">// Field report</span>
          <blockquote className="font-display text-3xl md:text-4xl font-black leading-tight mt-6 text-balance">
            "I stopped opening five tabs every morning. I just open Preprex and start."
          </blockquote>
          <div className="mt-8 font-mono-retro text-xs uppercase tracking-widest">
            Aditi R. — CSE '26 · Now @ product-based firm
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h2 className="font-display text-5xl md:text-7xl font-black tracking-tight text-balance max-w-[20ch] mx-auto">
            Your plan for tomorrow is <em className="text-primary">ten minutes away</em>.
          </h2>
          <button className="mt-10 px-10 py-5 bg-primary text-cream font-mono-retro text-sm font-bold uppercase tracking-[0.25em] border-2 border-foreground shadow-brutal hover:-translate-y-1 transition-transform">
            Rate my topics →
          </button>
          <p className="mt-6 font-mono-retro text-[11px] uppercase tracking-widest text-foreground/50">
            Free while you're a student · No card required
          </p>
        </div>
      </section>

      {/* Footer */}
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
            <a href="#" className="hover:text-mustard">Twitter</a>
            <a href="#" className="hover:text-mustard">GitHub</a>
            <a href="#" className="hover:text-mustard">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


export default LandingPage;
