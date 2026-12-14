"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

type Badge = "live" | "beta" | "soon" | null;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems: {
    name: string;
    path: string;
    badge: Badge;
  }[] = [
    { name: "Home", path: "/", badge: null },
    { name: "Writing", path: "/ielts-writing", badge: "live" },
    { name: "Improve", path: "/writing-improve", badge: "live" },
    { name: "Speaking", path: "/speaking", badge: "beta" },
    { name: "Listening", path: "#", badge: "soon" },
    { name: "Reading", path: "#", badge: "soon" },
  ];

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  const badgeClass = (badge: Badge) => {
    if (badge === "live")
      return "bg-live-soft text-live border-live/20";
    if (badge === "beta")
      return "bg-accent-soft text-accent border-accent/20";
    if (badge === "soon")
      return "bg-soon-soft text-soon border-border";
    return "";
  };

  const badgeLabel = (badge: Badge) => {
    if (badge === "live") return "Live";
    if (badge === "beta") return "Beta";
    if (badge === "soon") return "Soon";
    return "";
  };

  const BadgePill = ({ badge }: { badge: Badge }) => {
    if (!badge) return null;
    return (
      <span
        className={`text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded border ${badgeClass(badge)}`}
      >
        {badgeLabel(badge)}
      </span>
    );
  };

  return (
    <nav className="w-full z-50 bg-surface/95 backdrop-blur-sm border-b border-border sticky top-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[4.25rem]">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <Image src="/logo.png" alt="Mentors AI" width={38} height={38} />
            <div className="hidden sm:block min-w-0">
              <span className="block font-[family-name:var(--font-fraunces)] text-foreground text-[1.05rem] leading-tight truncate">
                Mentors&apos; Intelligence
              </span>
              <span className="block text-[11px] text-muted leading-tight">
                IELTS AI Practice
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-0.5">
            {navItems.map((item) => {
              const soon = item.badge === "soon";
              const content = (
                <>
                  <span>{item.name}</span>
                  <BadgePill badge={item.badge} />
                </>
              );

              if (soon) {
                return (
                  <span
                    key={item.name}
                    className="px-2.5 py-2 text-[13px] text-muted/80 cursor-default inline-flex items-center gap-1.5"
                  >
                    {content}
                  </span>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`px-2.5 py-2 text-[13px] transition-colors relative inline-flex items-center gap-1.5 ${
                    isActive(item.path)
                      ? "text-primary font-semibold"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {content}
                  {isActive(item.path) && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-muted hover:text-foreground p-2"
            aria-label="Toggle menu"
          >
            <span className="text-2xl leading-none">{isOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 ease-in-out border-t border-border ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0 border-t-0"
        } overflow-hidden bg-surface`}
      >
        <div className="px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const soon = item.badge === "soon";
            if (soon) {
              return (
                <span
                  key={item.name}
                  className="flex items-center gap-2 px-3 py-2.5 text-[14px] text-muted/80"
                >
                  {item.name}
                  <BadgePill badge={item.badge} />
                </span>
              );
            }
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-2 px-3 py-2.5 text-[14px] rounded-lg ${
                  isActive(item.path)
                    ? "text-primary font-semibold bg-primary-soft"
                    : "text-muted hover:text-foreground hover:bg-background"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
                <BadgePill badge={item.badge} />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
