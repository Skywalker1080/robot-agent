type IconName =
  | "robot"
  | "notifications"
  | "settings"
  | "brain"
  | "plus"
  | "image"
  | "mic"
  | "terminal";

function Icon({ name, className }: Readonly<{ name: IconName; className?: string }>) {
  if (name === "robot") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="7" width="16" height="12" rx="3" />
        <path d="M12 3v4M9 2h6" />
        <circle cx="9" cy="12" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="15" cy="12" r="1.2" fill="currentColor" stroke="none" />
        <path d="M8 16h8" />
      </svg>
    );
  }

  if (name === "settings") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2" />
      </svg>
    );
  }

  if (name === "notifications") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M15 18H9a2 2 0 0 1-2-2v-4a5 5 0 1 1 10 0v4a2 2 0 0 1-2 2Z" />
        <path d="M10 20a2 2 0 0 0 4 0" />
      </svg>
    );
  }

  if (name === "brain") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 4a3 3 0 0 0-3 3v1a2.5 2.5 0 0 0-2 2.4A2.6 2.6 0 0 0 6 13v1a3 3 0 0 0 3 3h1v-2H9a1 1 0 0 1-1-1v-1.5l-1-.5a.7.7 0 0 1 0-1.2l1-.5V7a1 1 0 0 1 1-1h1V4H9Z" />
        <path d="M15 4a3 3 0 0 1 3 3v1a2.5 2.5 0 0 1 2 2.4A2.6 2.6 0 0 1 18 13v1a3 3 0 0 1-3 3h-1v-2h1a1 1 0 0 0 1-1v-1.5l1-.5a.7.7 0 0 0 0-1.2l-1-.5V7a1 1 0 0 0-1-1h-1V4h1Z" />
        <path d="M10 8h4M10 12h4M12 16v4" />
      </svg>
    );
  }

  if (name === "plus") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    );
  }

  if (name === "image") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
        <circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none" />
        <path d="m6 17 4-4 3 3 3-2 2 3" />
      </svg>
    );
  }

  if (name === "mic") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="9" y="4" width="6" height="10" rx="3" />
        <path d="M6 11a6 6 0 0 0 12 0M12 17v3M9 20h6" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 9h8M8 12h8M8 15h5" />
    </svg>
  );
}

export default function HomePage() {
  const avatarUrl =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCJDee0N39jrVOar-iRhjUhD4PPYtlnzILB70gaTX5onnq3ca5JkDSnihETOnJWvZy80lFKIPKyJ_QNRNJ0d4cqTftFOCsZtS4EvZ_IZdHSEdWuhbV-2KJ8GfM3Nu1G66alXJqX0fZk78M3llQ2b214G1fYL7w0SUVHF95_OWXDHyDKzf0e_wpdJs2z0HMgBcjDf2ZzCq7Uyt0oMbsvzPBPXLsTZBRroJc44gs5mrO-nDQ0NDkd87Z5PQjJuhDHOp293KCl6p3glH4";
  const povUrl =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD1LW03UJ_cl7arH9luNVA9U_qrXMviwL2nHenQjwr68UKFMJUscf8O4PejW7z1ooNasPQFnx0ut66QGtV8GIicHdKC4oHuVOasUl6ACaKNom7ftS-didqULSAbhWCkq627qGot0iK8AKn5vmE7Yuh60vznKe0c9OdeCPMOmqe_64CPJ4qiEeEyBs0Cq0y73kLXMKdbIIXsKb1GI_WtNDijiRlMiH2pqcZTmpboxAfmN9rjCvC-42RXrVQfMkFUD4dcTDHzCWUgXLo";

  return (
    <main className="scanline relative flex min-h-screen w-full flex-col overflow-hidden bg-[#1e1614] font-display text-slate-100">
      <header className="z-20 flex items-center justify-between border-b border-primary/20 bg-background-dark px-8 py-3">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 text-primary">
            <Icon name="robot" className="size-8" />
            <h1 className="text-xl font-bold tracking-tight uppercase">Chat VECTOR</h1>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <a className="text-sm font-medium transition-colors hover:text-primary" href="#">
              DASHBOARD
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded border border-primary/30 bg-primary/10 px-3 py-1">
            <span className="size-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-xs font-bold text-primary">SYSTEM ACTIVE</span>
          </div>
          <div className="flex gap-2">
            <button className="rounded-lg bg-primary/10 p-2 text-slate-100 transition-colors hover:bg-primary/20">
              <Icon name="notifications" className="size-5" />
            </button>
            <button className="rounded-lg bg-primary/10 p-2 text-slate-100 transition-colors hover:bg-primary/20">
              <Icon name="settings" className="size-5" />
            </button>
          </div>
          <div className="size-10 overflow-hidden rounded-full border border-primary/40 bg-primary/20">
            <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `url('${avatarUrl}')` }} />
          </div>
        </div>
      </header>

      <section className="relative flex flex-1 items-center justify-center p-6">
        <div className="glass-panel glow-border absolute right-8 top-8 z-20 aspect-video w-80 overflow-hidden rounded-xl border border-primary/30">
          <div className="absolute left-2 top-2 flex items-center gap-2 rounded bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-tighter">
            <span className="size-1.5 rounded-full bg-slate-400" />
            Manipulator POV: Offline
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] text-white/50">ISO 400 | 60FPS</div>
          <div className="h-full w-full bg-slate-900 bg-cover bg-center" style={{ backgroundImage: `url('${povUrl}')` }}>
            <div
              className="pointer-events-none h-full w-full opacity-30"
              style={{
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(195, 96, 60, 0.1) 2px)",
              }}
            />
          </div>
        </div>

        <div className="absolute left-8 top-8 z-20 flex flex-col gap-4">
          <div className="glass-panel w-48 rounded-xl border-l-4 border-l-primary p-4">
            <div className="mb-1 text-[10px] uppercase text-accent-cloudy">Battery</div>
            <div className="text-xl font-bold tracking-tighter">88%</div>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-primary/10">
              <div className="h-full w-[88%] bg-primary" />
            </div>
          </div>
          <div className="glass-panel w-48 rounded-xl border-l-4 border-l-accent-cloudy p-4">
            <div className="mb-1 text-[10px] uppercase text-accent-cloudy">Core Temp</div>
            <div className="text-xl font-bold tracking-tighter">42{"\u00B0"}C</div>
          </div>
        </div>

        <div className="flex w-full max-w-4xl flex-col items-center justify-center space-y-12">
          <div className="group relative">
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-[100px] transition-all group-hover:bg-primary/30" />
            <div className="relative flex size-64 items-center justify-center md:size-80">
              <div className="absolute inset-0 animate-[spin_20s_linear_infinite] rounded-full border-2 border-dashed border-primary/30" />
              <div className="absolute inset-8 animate-[spin_15s_linear_infinite_reverse] rounded-full border border-primary/20" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="glass-panel flex size-48 items-center justify-center rounded-full border-2 border-primary/50 shadow-[0_0_30px_rgba(195,96,60,0.3)] md:size-56">
                  <Icon name="brain" className="size-24 animate-pulse text-primary md:size-28" />
                </div>
              </div>
            </div>
          </div>

          <div className="z-10 text-center">
            <h2 className="mb-2 text-2xl font-bold uppercase tracking-widest">Agent Active</h2>
            <div className="flex items-center justify-center gap-1">
              <div className="size-1 bg-primary" />
              <p className="text-sm font-medium uppercase tracking-tighter text-primary">Awaiting instruction sequence...</p>
              <div className="size-1 bg-primary" />
            </div>
          </div>

          <div className="glass-panel glow-border w-full max-w-3xl rounded-2xl border border-primary/40 p-2">
            <div className="flex items-end gap-2 rounded-xl bg-background-dark/40 p-4">
              <button className="p-3 text-accent-cloudy transition-colors hover:text-primary">
                <Icon name="plus" className="size-6" />
              </button>
              <div className="flex flex-1 flex-col">
                <textarea
                  className="resize-none border-none bg-transparent px-0 py-2 text-lg text-slate-100 placeholder:text-accent-cloudy/50 focus:ring-0"
                  placeholder="Initialize command sequence..."
                  rows={1}
                />
              </div>
              <div className="flex items-center gap-3 pb-1">
                <button className="p-2 text-accent-cloudy transition-colors hover:text-primary">
                  <Icon name="image" className="size-6" />
                </button>
                <button className="p-2 text-accent-cloudy transition-colors hover:text-primary">
                  <Icon name="mic" className="size-6" />
                </button>
                <button className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/80">
                  <span>Execute</span>
                  <Icon name="terminal" className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-8 left-8 right-8 flex items-end justify-between">
          <div className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-accent-cloudy/60">
            <div>X: 124.55</div>
            <div>Y: -82.10</div>
            <div>Z: 442.01</div>
            <div>R: 12.00</div>
          </div>
          <div className="flex gap-4">
            <div className="glass-panel flex items-center gap-3 rounded border border-primary/20 px-4 py-2">
              <div className="size-2 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
              <span className="text-[10px] uppercase tracking-widest text-accent-cloudy">Subsystems Nominal</span>
            </div>
            <div className="glass-panel flex items-center gap-3 rounded border border-primary/20 px-4 py-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent-cloudy">
                Safety Override: <span className="text-primary">Off</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
