import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import en from "../../locales/en.json";
import my from "../../locales/my.json";

export type Lang = "en" | "my";
export type Currency = "MMK" | "USD";

// Indicative mid-market rate (~2,100 MMK per US$1 in late Dec 2026, e.g. Wise/XE).
// Used only to display equivalent Ks prices — not an official or guaranteed rate.
export const USD_TO_MMK = 2100;

// Locale copy lives in client/src/locales/en.json and my.json.
// `Dict` is the English shape; Burmese must match it (see
// `satisfies Record<Lang, Dict>` below, enforced by `pnpm check`).
export type Dict = typeof en;

const DICT: Record<Lang, Dict> = { en, my } satisfies Record<Lang, Dict>;

// Typed views over the JSON shapes whose union types JSON inference
// widens (menu ids are strings at runtime; workflow rows differ per tab).
export type MenuNames = Record<string, string>;

export type WorkflowTab = {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
  foot?: string;
  rows?: (
    | { name: string; meta: string; price: number }
    | { no: string; item: string; status: string; tone: string }
  )[];
  stats?: { label: string; valueUsd: number | null; valueText?: string; delta: string }[];
};

export type MenuRow = { name: string; meta: string; price: number };
export type OrderRow = { no: string; item: string; status: string; tone: string };
export type StatRow = { label: string; valueUsd: number | null; valueText?: string; delta: string };

const MoneyCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  t: Dict;
  money: (usd: number) => string;
  mmk: (usd: number) => string;
}>({} as never);

export function useLang() {
  return useContext(MoneyCtx);
}

export function fmtMMK(ks: number) {
  // Round to clean, counter-friendly Ks amounts (e.g. 39,900 -> 40,000 Ks).
  const rounded =
    ks >= 5000 ? Math.round(ks / 1000) * 1000 : ks >= 1000 ? Math.round(ks / 100) * 100 : Math.round(ks / 10) * 10;
  return `${rounded.toLocaleString("en-US")} Ks`;
}
export function fmtUSD(usd: number) {
  return `$${usd.toFixed(2)}`;
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "my" || param === "en") return param;
    const stored = localStorage.getItem("khayin-lang");
    return stored === "my" || stored === "en" ? stored : "en";
  });
  const [currency, setCurrencyState] = useState<Currency>(() => {
    const param = new URLSearchParams(window.location.search).get("cur");
    if (param === "USD" || param === "MMK") return param;
    const stored = localStorage.getItem("khayin-cur");
    return stored === "USD" || stored === "MMK" ? stored : "MMK";
  });

  useEffect(() => {
    document.documentElement.lang = lang === "my" ? "my" : "en";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("khayin-lang", l);
  };
  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    localStorage.setItem("khayin-cur", c);
  };

  const money = (usd: number) =>
    currency === "MMK" ? fmtMMK(usd * USD_TO_MMK) : fmtUSD(usd);
  const mmk = (usd: number) => fmtMMK(usd * USD_TO_MMK);

  return (
    <MoneyCtx.Provider value={{ lang, setLang, currency, setCurrency, t: DICT[lang], money, mmk }}>
      {children}
    </MoneyCtx.Provider>
  );
}
