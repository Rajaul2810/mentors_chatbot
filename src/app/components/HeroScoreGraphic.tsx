const criteria = [
  { label: "Task Achievement", score: 7.0, width: "78%", color: "bg-writing" },
  { label: "Coherence & Cohesion", score: 7.5, width: "84%", color: "bg-listening" },
  { label: "Lexical Resource", score: 7.0, width: "78%", color: "bg-reading" },
  { label: "Grammar Range", score: 8.0, width: "89%", color: "bg-speaking" },
];

export default function HeroScoreGraphic() {
  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto animate-fade-up-delay-2">
      <div
        className="absolute -inset-4 rounded-[2rem] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 70% 30%, rgba(21,79,156,0.12), transparent 60%)",
        }}
      />

      <div className="relative bg-surface border-2 border-border rounded-[1.5rem] p-6 sm:p-7 shadow-[var(--shadow-md)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-muted mb-1">
              Sample feedback
            </p>
            <p className="text-[15px] font-bold text-foreground">
              Writing · Task 2
            </p>
          </div>
          <span className="text-[12px] font-bold px-2.5 py-1 rounded-md bg-live-soft text-live border border-live/30">
            AI scored
          </span>
        </div>

        <div className="flex items-center gap-6 mb-7">
          <div className="relative w-[8.5rem] h-[8.5rem] shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="var(--border)"
                strokeWidth="10"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="339.3"
                className="animate-score-ring"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-[family-name:var(--font-fraunces)] text-[2.75rem] font-semibold text-foreground leading-none">
                7.5
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wide text-muted mt-1">
                Band
              </span>
            </div>
          </div>

          <div>
            <p className="text-[13px] font-bold text-foreground mb-1">
              Overall predicted
            </p>
            <p className="text-[13px] text-muted font-medium leading-relaxed">
              Instant band estimate with criterion-level scores after each
              practice.
            </p>
          </div>
        </div>

        <div className="space-y-3.5">
          {criteria.map((item, i) => (
            <div key={item.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13px] font-semibold text-foreground">
                  {item.label}
                </span>
                <span className="text-[13px] font-bold text-primary tabular-nums">
                  {item.score.toFixed(1)}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-background border border-border overflow-hidden">
                <div
                  className={`h-full rounded-full ${item.color} animate-bar-grow`}
                  style={{
                    width: item.width,
                    animationDelay: `${0.35 + i * 0.1}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
