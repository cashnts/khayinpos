import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { useLang } from "./i18n";

export default function Faq() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-t border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <h2 className={`text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05] ${lang === "my" ? "!leading-[1.55]" : ""} ${lang === "my" ? "text-balance" : ""}`}>
            {t.faqTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.faqTitle2}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background">
            {t.faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-accent/60 sm:px-6"
                  >
                    <span className="text-[15px] font-semibold text-foreground">{f.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        isOpen ? "bg-primary text-white dark:text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-[1.75] text-muted-foreground sm:px-6">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t.faqSomething}{" "}
            <a href="mailto:hello@khayin.app" className="font-semibold text-primary hover:underline">
              hello@khayin.app
            </a>{" "}
            {t.faqFounderReplies}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
