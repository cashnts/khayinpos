import { useEffect, useState } from "react";
import { Leaf, Menu, X, ArrowRight, Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "./i18n";
import { useTheme } from "@/contexts/ThemeContext";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="KhaYin home">
      <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-white dark:text-primary-foreground shadow-sm">
        <Leaf className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span className={`text-[1.15rem] font-bold tracking-tight ${dark ? "text-white" : "text-foreground"}`}>
        Kha<span className="text-primary">Yin</span>
      </span>
    </a>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-full text-foreground transition-colors hover:bg-accent ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 10, opacity: 0, rotate: 40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -10, opacity: 0, rotate: -40 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex"
        >
          {isDark ? <Sun className="h-[1.15rem] w-[1.15rem]" /> : <Moon className="h-[1.15rem] w-[1.15rem]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}


export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`inline-flex items-center rounded-full border border-border bg-card p-0.5 ${className}`}
      role="group"
      aria-label="Language / ဘာသာစကား"
    >
      {(["en", "my"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1.5 text-xs font-semibold leading-[1.5] transition-colors ${
            lang === l ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l === "en" ? "EN" : "မြန်မာ"}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {t.nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LangToggle className="hidden md:inline-flex" />
          <ThemeToggle className="hidden sm:flex" />
          <a
            href="#pricing"
            className="hidden whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent lg:block"
          >
            {t.signIn}
          </a>
          <a
            href="#start"
            className="group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4.5 py-2.5 text-sm font-semibold text-white dark:text-primary-foreground shadow-sm transition-all hover:bg-[#0b6a52] dark:hover:bg-[#5eead4] lg:inline-flex"
          >
            {t.startFree}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          {t.nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-foreground hover:bg-accent"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#start"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white dark:text-primary-foreground"
          >
            {t.startFree} <ArrowRight className="h-4 w-4" />
          </a>
          <div className="mt-3 flex items-center justify-between rounded-lg px-3 py-2">
            <span className="text-[15px] font-medium text-foreground">Language / ဘာသာစကား</span>
            <LangToggle />
          </div>
          <div className="mt-1 flex items-center justify-between rounded-lg px-3 py-2">
            <span className="text-[15px] font-medium text-foreground">{t.appearance}</span>
            <ThemeToggle />
          </div>
        </nav>
      )}
    </header>
  );
}
