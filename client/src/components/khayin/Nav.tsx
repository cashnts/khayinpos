import { useEffect, useRef, useState } from "react";
import { Leaf, Menu, X, ArrowRight, Moon, Sun, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "./i18n";
import { useTheme } from "@/contexts/ThemeContext";

type NavLink = { label: string; href: string };

function NavDropdown({
  label,
  links,
  open,
  onToggle,
  onClose,
  reduce,
}: {
  label: string;
  links: NavLink[];
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  reduce: boolean | null;
}) {
  return (
    <>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={onToggle}
        className="flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-[calc(100%+8px)] w-48 -translate-x-1/2 rounded-xl border border-border bg-card p-1.5 shadow-lg"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                role="menuitem"
                onClick={onClose}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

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
      className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-foreground transition-colors hover:bg-accent ${className}`}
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
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}


export function LangToggle({ className = "" }: { className?: string }) {
  const { t, lang, setLang } = useLang();
  return (
    <div
      className={`inline-flex items-center rounded-full border border-border bg-card p-0.5 ${className}`}
      role="group"
      aria-label={t.languageLabel}
    >
      {(["en", "my"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2 py-1 text-[11px] font-semibold leading-[1.4] transition-colors ${
            lang === l ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l === "en" ? "EN" : t.myOption}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"product" | "more" | null>(null);
  const navMenusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [lang]);

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: PointerEvent) => {
      if (navMenusRef.current && !navMenusRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  const primaryLinks = t.nav.slice(0, 4);
  const secondaryLinks = t.nav.slice(4);
  const isMy = lang === "my";
  const productLinks = t.nav.slice(0, 4);
  const pricingLink = t.nav[4];
  const moreLinks = t.nav.slice(5);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden min-w-0 items-center justify-center gap-1 lg:flex" aria-label="Primary">
          <div className="flex items-center gap-1" ref={navMenusRef}>
            {isMy ? (
              <>
                <div className="relative">
                  <NavDropdown
                    label={t.navProduct}
                    links={productLinks}
                    open={openMenu === "product"}
                    onToggle={() => setOpenMenu((v) => (v === "product" ? null : "product"))}
                    onClose={() => setOpenMenu(null)}
                    reduce={reduce}
                  />
                </div>
                {pricingLink && (
                  <a
                    href={pricingLink.href}
                    className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {pricingLink.label}
                  </a>
                )}
                <div className="relative">
                  <NavDropdown
                    label={t.navMore}
                    links={moreLinks}
                    open={openMenu === "more"}
                    onToggle={() => setOpenMenu((v) => (v === "more" ? null : "more"))}
                    onClose={() => setOpenMenu(null)}
                    reduce={reduce}
                  />
                </div>
              </>
            ) : (
              <>
                {primaryLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {l.label}
                  </a>
                ))}
                <div className="relative">
                  <NavDropdown
                    label={t.navMore}
                    links={secondaryLinks}
                    open={openMenu === "more"}
                    onToggle={() => setOpenMenu((v) => (v === "more" ? null : "more"))}
                    onClose={() => setOpenMenu(null)}
                    reduce={reduce}
                  />
                </div>
              </>
            )}
          </div>
        </nav>
        <div className="flex min-w-0 items-center justify-end gap-1 sm:gap-1.5">
          <div className="hidden items-center gap-1 md:flex" aria-label="Preferences">
            <LangToggle />
            <span className="h-4 w-px bg-border" aria-hidden />
            <ThemeToggle />
          </div>
          <a
            href="#pricing"
            className="hidden whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent xl:block"
          >
            {t.signIn}
          </a>
          <a
            href="#start"
            className="cta-feedback group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0b6a52] dark:text-primary-foreground dark:hover:bg-[#5eead4] lg:inline-flex"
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
            href="#pricing"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-foreground hover:bg-accent"
          >
            {t.signIn}
          </a>
          <a
            href="#start"
            onClick={() => setOpen(false)}
            className="cta-feedback mt-3 flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white dark:text-primary-foreground"
          >
            {t.startFree} <ArrowRight className="h-4 w-4" />
          </a>
          <div className="mt-3 flex items-center justify-between rounded-lg px-3 py-2">
            <span className="text-[15px] font-medium text-foreground">{t.languageLabel}</span>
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
