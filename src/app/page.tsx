import Chatbot from "./components/Chatbot";
import HeroScoreGraphic from "./components/HeroScoreGraphic";
import Link from "next/link";
import {
  LuPenLine,
  LuMic,
  LuHeadphones,
  LuBookOpen,
  LuSparkles,
  LuClipboardCheck,
  LuGraduationCap,
  LuArrowRight,
} from "react-icons/lu";

const modules = [
  {
    id: "writing",
    title: "Writing",
    description:
      "Practice Task-style essays and get AI feedback on band criteria, grammar, and vocabulary.",
    features: "Band scores · Corrections · Model rewrite",
    href: "/ielts-writing",
    available: true,
    badge: "Live",
    badgeClass: "bg-live-soft text-live border-live/30",
    icon: LuPenLine,
    chip: "bg-writing text-white",
    ring: "ring-writing/20",
  },
  {
    id: "speaking",
    title: "Speaking",
    description:
      "Speak on IELTS topics with live transcript and AI feedback on fluency and language.",
    features: "Voice practice · Fluency check · Band feedback",
    href: "/speaking",
    available: true,
    badge: "Beta",
    badgeClass: "bg-accent-soft text-accent border-accent/30",
    icon: LuMic,
    chip: "bg-speaking text-white",
    ring: "ring-speaking/20",
  },
  {
    id: "listening",
    title: "Listening",
    description:
      "Train with AI listening drills and question types matched to the IELTS exam format.",
    features: "Audio drills · Question types · Instant check",
    href: "#",
    available: false,
    badge: "Soon",
    badgeClass: "bg-soon-soft text-soon border-border",
    icon: LuHeadphones,
    chip: "bg-listening text-white",
    ring: "ring-listening/20",
  },
  {
    id: "reading",
    title: "Reading",
    description:
      "Build speed and accuracy with AI-guided reading passages and comprehension practice.",
    features: "Passages · Timed sets · Skill tips",
    href: "#",
    available: false,
    badge: "Soon",
    badgeClass: "bg-soon-soft text-soon border-border",
    icon: LuBookOpen,
    chip: "bg-reading text-white",
    ring: "ring-reading/20",
  },
];

const steps = [
  {
    icon: LuGraduationCap,
    title: "Pick a module",
    text: "Choose Writing or Speaking—Listening and Reading are next.",
  },
  {
    icon: LuSparkles,
    title: "Practice with AI",
    text: "Answer real-style prompts. Speak or write at your own pace.",
  },
  {
    icon: LuClipboardCheck,
    title: "Get band feedback",
    text: "See scores, corrections, and clear next steps to improve.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="absolute inset-0 hero-grid pointer-events-none opacity-50" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 85% 40%, rgba(21,79,156,0.08) 0%, transparent 55%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="animate-fade-up max-w-xl">
              <div className="inline-flex items-center gap-2 mb-5 px-3.5 py-2 rounded-full bg-background border border-border">
                <span className="w-2 h-2 rounded-full bg-live" />
                <span className="text-[13px] font-semibold text-foreground tracking-wide">
                  IELTS · 4 modules · AI feedback
                </span>
              </div>

              <p className="font-[family-name:var(--font-fraunces)] text-[2.5rem] sm:text-[3.35rem] text-foreground leading-[1.08] tracking-tight mb-4 font-semibold">
                Mentors&apos; Intelligence
              </p>
              <h1 className="text-[1.35rem] sm:text-[1.65rem] font-bold text-foreground leading-snug mb-4">
                AI practice for Listening, Reading, Writing &amp; Speaking
              </h1>
              <p className="text-base text-muted leading-relaxed mb-8 font-medium">
                Instant band-style feedback on Writing and Speaking. Listening
                and Reading are coming soon—clear practice, anytime.
              </p>
              <div className="flex flex-wrap items-center gap-3 animate-fade-up-delay">
                <Link
                  href="/ielts-writing"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-white text-base font-bold rounded-lg transition-colors shadow-[var(--shadow-sm)]"
                >
                  Start Writing
                  <LuArrowRight className="text-lg" strokeWidth={2.5} />
                </Link>
                <Link
                  href="/speaking"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-background border-2 border-border text-foreground text-base font-bold rounded-lg hover:border-primary hover:text-primary transition-colors"
                >
                  Try Speaking
                </Link>
              </div>
            </div>

            <HeroScoreGraphic />
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="mb-8 animate-fade-up">
          <h2 className="font-[family-name:var(--font-fraunces)] text-[1.85rem] sm:text-[2.15rem] text-foreground mb-2 leading-tight font-semibold">
            Four modules. One place to practice.
          </h2>
          <p className="text-base text-muted max-w-xl font-medium">
            Start with what is live. Check back for Listening and Reading.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 animate-fade-up-delay">
          {modules.map((mod) => {
            const Icon = mod.icon;
            const CardInner = (
              <>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl ${mod.chip} flex items-center justify-center shadow-[var(--shadow-sm)] ring-4 ${mod.ring}`}
                  >
                    <Icon className="text-[24px]" strokeWidth={2.5} />
                  </div>
                  <span
                    className={`text-[12px] font-bold px-2.5 py-1 rounded-md border ${mod.badgeClass}`}
                  >
                    {mod.badge}
                  </span>
                </div>
                <h3 className="text-[1.35rem] font-bold text-foreground mb-2 tracking-tight">
                  {mod.title}
                </h3>
                <p className="text-[15px] text-muted leading-relaxed mb-3 font-medium">
                  {mod.description}
                </p>
                <p className="text-[13px] text-foreground/70 mb-4 font-medium">
                  {mod.features}
                </p>
                {mod.available ? (
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-primary group-hover:gap-2.5 transition-all">
                    Start practice
                    <LuArrowRight className="text-base" strokeWidth={2.5} />
                  </span>
                ) : (
                  <span className="inline-flex text-[14px] font-semibold text-soon">
                    Coming soon
                  </span>
                )}
              </>
            );

            if (mod.available) {
              return (
                <Link
                  key={mod.id}
                  href={mod.href}
                  className="group block bg-surface border-2 border-border rounded-2xl p-5 sm:p-6 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5 hover:border-primary/40 transition-all duration-200"
                >
                  {CardInner}
                </Link>
              );
            }

            return (
              <div
                key={mod.id}
                className="bg-surface border-2 border-border rounded-2xl p-5 sm:p-6 shadow-[var(--shadow-sm)]"
              >
                {CardInner}
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="mb-8">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[1.85rem] sm:text-[2.15rem] text-foreground mb-2 leading-tight font-semibold">
              How it works
            </h2>
            <p className="text-base text-muted max-w-xl font-medium">
              Three steps from practice to clearer progress.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="flex gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shadow-[var(--shadow-sm)]">
                    <Icon className="text-[20px]" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-[12px] font-bold text-primary uppercase tracking-wider mb-1">
                      Step {i + 1}
                    </p>
                    <h3 className="text-base font-bold text-foreground mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-[14px] text-muted leading-relaxed font-medium">
                      {step.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Chatbot />
    </main>
  );
}
