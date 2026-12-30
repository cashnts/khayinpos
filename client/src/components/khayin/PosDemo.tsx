import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Wifi,
  WifiOff,
  Plus,
  Minus,
  Trash2,
  Check,
  CupSoda,
  Sparkles,
  ReceiptText,
  RotateCcw,
} from "lucide-react";
import { MENU, MENU_CATEGORIES, SUGAR_LEVELS, type MenuCategory, type MenuItem } from "./data";
import { useLang, type MenuNames } from "./i18n";

type CartLine = {
  key: string;
  item: MenuItem;
  optionId: string | null;
  qty: number;
  sugar?: string;
  ice?: string;
  toppings: string[];
  unitPrice: number;
};

const TAX_RATE = 0; // Myanmar teashops: no sales tax added at the counter

export default function PosDemo() {
  const { t, lang, money } = useLang();
  const menuNames = t.menuNames as MenuNames;
  const menuDescriptions = t.menuDescriptions as MenuNames;
  const iceLabel = (en: string) => (lang === "my" ? t.iceLevels[( ["No ice", "Less ice", "Regular", "Extra"] as const).indexOf(en as never)] ?? en : en);
  const toppingName = (id: string) => t.toppings.find((x) => x.id === id)?.name ?? id;
  const [category, setCategory] = useState<MenuCategory>("Tea");
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [selectedOption, setSelectedOption] = useState("cho-seint");
  const [sugar, setSugar] = useState<string>("50%");
  const [ice, setIce] = useState<string>("Regular");
  const [toppings, setToppings] = useState<string[]>([]);
  const [cart, setCart] = useState<CartLine[]>([
    {
      key: "seed-1",
      item: MENU.Tea[0],
      optionId: "cho-seint",
      qty: 1,
      toppings: [],
      unitPrice: MENU.Tea[0].price,
    },
  ]);
  const [offline, setOffline] = useState(false);
  const [paid, setPaid] = useState(false);
  const [orderNo, setOrderNo] = useState(1047);

  const subtotal = useMemo(() => cart.reduce((s, l) => s + l.unitPrice * l.qty, 0), [cart]);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const menuOptions = t.menuOptions as MenuNames;

  const toppingPrice = (ids: string[]) =>
    ids.reduce((s, id) => s + (t.toppings.find((x) => x.id === id)?.price ?? 0), 0);

  const openItem = (item: MenuItem) => {
    setSelected(item);
    setSelectedOption(item.options?.[0] ?? "");
    setSugar("50%");
    setIce("Regular");
    setToppings([]);
  };

  const addSelected = () => {
    if (!selected) return;
    const unitPrice = selected.price + toppingPrice(toppings);
    const line: CartLine = {
      key: `${selected.id}-${Date.now()}`,
      item: selected,
      optionId: selected.options?.includes(selectedOption) ? selectedOption : null,
      qty: 1,
      ...(selected.hasSugarOptions ? { sugar } : {}),
      ...(selected.hasIceOptions ? { ice } : {}),
      toppings,
      unitPrice,
    };
    setCart((c) => [...c, line]);
    setSelected(null);
  };

  const quickAdd = (item: MenuItem) => {
    const line: CartLine = {
      key: `${item.id}-q-${Date.now()}`,
      item,
      optionId: item.options?.[0] ?? null,
      qty: 1,
      ...(item.hasSugarOptions ? { sugar: "50%" } : {}),
      ...(item.hasIceOptions ? { ice: "Regular" } : {}),
      toppings: [],
      unitPrice: item.price,
    };
    setCart((c) => [...c, line]);
  };

  const changeQty = (key: string, delta: number) =>
    setCart((c) =>
      c
        .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0),
    );

  const charge = () => {
    if (cart.length === 0) return;
    setPaid(true);
    setOrderNo((n) => n + 1);
  };

  const resetDemo = () => {
    setCart([]);
    setPaid(false);
    setSelected(null);
  };

  const toppingNames = (ids: string[]) =>
    ids.map((id) => toppingName(id)).join(", ");

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_16px_40px_-20px_rgba(16,32,26,0.18)]">
      {/* Window chrome */}
      <div className="flex items-center gap-2.5 border-b border-border bg-muted/60 px-3 py-2.5 sm:gap-3 sm:px-4">
        <span className="hidden shrink-0 gap-1.5 min-[420px]:flex" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">
          <span className="hidden sm:inline">pos.khayin.app — </span>{t.posShop}
        </span>
        <div
          className="ml-auto inline-flex shrink-0 items-center rounded-md border border-border bg-card p-0.5"
          role="radiogroup"
          aria-label="Connection preview"
        >
          <button
            type="button"
            role="radio"
            aria-checked={!offline}
            onClick={() => setOffline(false)}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors sm:py-1 ${
              !offline ? "bg-primary text-white dark:text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Wifi className="h-3.5 w-3.5" /> {t.posOnline}
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={offline}
            onClick={() => setOffline(true)}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors sm:py-1 ${
              offline ? "bg-amber-500 text-white" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <WifiOff className="h-3.5 w-3.5" /> {t.posOffline}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr_300px]">
        {/* Menu side */}
        <div className="p-3.5 sm:p-5">
          <div
            className="-mx-3.5 flex items-center gap-2 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
            role="tablist"
            aria-label="Menu categories"
          >
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors sm:py-1.5 ${
                  category === cat
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {t.categories[MENU_CATEGORIES.indexOf(cat)]}
              </button>
            ))}
            <span className="ml-auto hidden items-center gap-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> {t.posHint}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-2">
            {MENU[category].map((item) => (
              <div key={item.id} className="group relative">
                <button
                  type="button"
                  onClick={() => openItem(item)}
                  className="flex h-full w-full flex-col items-start gap-2 rounded-xl border border-border bg-card p-3 text-left transition-colors hover:border-primary/40"
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.tone}`}>
                    <CupSoda className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-[13px] font-semibold leading-tight text-foreground">{menuNames[item.id] ?? item.name}</span>
                  {menuDescriptions[item.id] && (
                    <span className="text-[10px] leading-snug text-muted-foreground">{menuDescriptions[item.id]}</span>
                  )}
                  {item.options && (
                    <span className="text-[10px] leading-snug text-muted-foreground">
                      {item.options.map((option) => menuOptions[option] ?? option).join(" · ")}
                    </span>
                  )}
                  <span className="mt-auto flex w-full items-center justify-between">
                    <span className="font-mono text-[13px] font-semibold text-foreground">{money(item.price)}</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => quickAdd(item)}
                  aria-label={`${t.posQuickAdd} ${menuNames[item.id] ?? item.name}`}
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white dark:text-primary-foreground shadow transition-all hover:bg-primary focus:opacity-100 sm:h-6 sm:w-6 sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
            {t.posDemoNote}
          </p>
        </div>

        {/* Cart side */}
        <div className="flex flex-col border-t border-border bg-muted/40 md:border-l md:border-t-0">
          <div className="flex items-center justify-between px-4 pb-1 pt-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
              <ReceiptText className="h-4 w-4 text-primary" /> {t.posCurrentOrder}
            </h3>
            <span className="font-mono text-[11px] text-muted-foreground">#{orderNo}</span>
          </div>

          <div className="max-h-56 flex-1 space-y-2.5 overflow-y-auto px-4 py-2 md:max-h-none">
            {cart.length === 0 && !paid && (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <CupSoda className="h-8 w-8 text-muted-foreground/50" />
                <p className="mt-2 text-sm text-muted-foreground">{t.posEmpty}</p>
              </div>
            )}
            <AnimatePresence initial={false}>
              {cart.map((line) => (
                <motion.div
                  key={line.key}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="rounded-lg border border-border bg-card p-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-semibold leading-snug text-foreground">{menuNames[line.item.id] ?? line.item.name}</p>
                      {menuDescriptions[line.item.id] && (
                        <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{menuDescriptions[line.item.id]}</p>
                      )}
                    </div>
                    <p className="font-mono text-[13px] font-semibold text-foreground">
                      {money(line.unitPrice * line.qty)}
                    </p>
                  </div>
                  {(line.optionId || line.item.hasSugarOptions || line.item.hasIceOptions || line.toppings.length > 0) && (
                    <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                      {[
                        line.optionId ? menuOptions[line.optionId] ?? line.optionId : null,
                        line.item.hasSugarOptions ? `${t.posSugarWord} ${line.sugar ?? "50%"}` : null,
                        line.item.hasIceOptions ? iceLabel(line.ice ?? "Regular") : null,
                        line.toppings.length > 0 ? `+${toppingNames(line.toppings)}` : null,
                      ].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => changeQty(line.key, -1)}
                      aria-label={`${t.posDecrease} ${line.item.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-accent sm:h-6 sm:w-6"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center font-mono text-xs font-semibold">{line.qty}</span>
                    <button
                      type="button"
                      onClick={() => changeQty(line.key, 1)}
                      aria-label={`${t.posIncrease} ${line.item.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-accent sm:h-6 sm:w-6"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCart((c) => c.filter((l) => l.key !== line.key))}
                      aria-label={`${t.posRemove} ${line.item.name}`}
                      className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600 sm:h-6 sm:w-6"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="border-t border-dashed border-border px-4 py-3">
            <dl className="space-y-1 font-mono text-[13px]">
              <div className="flex justify-between text-muted-foreground">
                <dt>{t.posSubtotal} ({count} {count === 1 ? t.posItem : t.posItems})</dt>
                <dd>{money(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <dt>{t.posTax}</dt>
                <dd>{money(tax)}</dd>
              </div>
              <div className="flex justify-between pt-1 text-[15px] font-bold text-foreground">
                <dt>{t.posTotal}</dt>
                <dd>{money(total)}</dd>
              </div>
            </dl>

            {paid ? (
              <div className="mt-3">
                <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white">
                  <Check className="h-4.5 w-4.5" /> {t.posPaid} #{orderNo}
                </div>
                <button
                  type="button"
                  onClick={resetDemo}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  <RotateCcw className="h-4 w-4" /> {t.posNewOrder}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={charge}
                disabled={cart.length === 0}
                className="mt-3 w-full rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white dark:text-primary-foreground shadow-sm transition-all hover:bg-[#0b6a52] dark:hover:bg-[#5eead4] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t.posCharge} {money(total)}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modifier sheet */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
            onClick={() => setSelected(null)}
            role="presentation"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-card p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-2xl sm:p-5 sm:pb-5"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${t.posCustomize} ${menuNames[selected.id] ?? selected.name}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-foreground">{menuNames[selected.id] ?? selected.name}</h3>
                  {menuDescriptions[selected.id] && (
                    <p className="text-xs text-muted-foreground">{menuDescriptions[selected.id]}</p>
                  )}
                  <p className="font-mono text-sm text-muted-foreground">{money(selected.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="flex min-h-9 items-center rounded-full px-3 text-xs font-semibold text-muted-foreground hover:bg-accent hover:text-foreground sm:min-h-0 sm:px-2.5 sm:py-1"
                >
                  {t.posCancel}
                </button>
              </div>

              {selected.options?.length ? (
                <>
                  <p className="mt-5 text-sm font-bold text-foreground">{t.posTeaOption}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedOption(option)}
                        aria-pressed={selectedOption === option}
                        className={`min-h-10 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors sm:min-h-0 ${
                          selectedOption === option ? "bg-foreground text-background" : "bg-muted text-foreground hover:bg-accent"
                        }`}
                      >
                        {menuOptions[option] ?? option}
                      </button>
                    ))}
                  </div>
                </>
              ) : null}

              {selected.hasSugarOptions && (
                <>
                  <p className="mt-5 text-sm font-bold text-foreground">{t.posSugar}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SUGAR_LEVELS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSugar(s)}
                        aria-pressed={sugar === s}
                        className={`min-h-10 rounded-full px-3.5 py-2 font-mono text-[13px] font-semibold transition-colors sm:min-h-0 ${
                          sugar === s ? "bg-foreground text-background" : "bg-muted text-foreground hover:bg-accent"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {selected.hasIceOptions && (
                <>
                  <p className="mt-5 text-sm font-bold text-foreground">{t.posIce}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {t.iceLevels.map((s, idx) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setIce(["No ice", "Less ice", "Regular", "Extra"][idx])}
                        aria-pressed={iceLabel(ice) === s}
                        className={`min-h-10 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors sm:min-h-0 ${
                          iceLabel(ice) === s ? "bg-foreground text-background" : "bg-muted text-foreground hover:bg-accent"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {selected.hasToppings && (
                <>
                  <p className="mt-5 text-sm font-bold text-foreground">{t.posToppings}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {t.toppings.map((tp) => {
                      const on = toppings.includes(tp.id);
                      return (
                        <button
                          key={tp.id}
                          type="button"
                          onClick={() =>
                            setToppings((prev) => (on ? prev.filter((x) => x !== tp.id) : [...prev, tp.id]))
                          }
                          aria-pressed={on}
                          className={`min-h-10 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors sm:min-h-0 ${
                            on ? "bg-primary text-white dark:text-primary-foreground" : "bg-muted text-foreground hover:bg-accent"
                          }`}
                        >
                          {tp.name} <span className="font-mono text-[11px] opacity-80">+{money(tp.price)}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={addSelected}
                className="mt-6 w-full rounded-xl bg-primary px-4 py-4 text-sm font-bold text-white dark:text-primary-foreground shadow-sm transition-colors hover:bg-[#0b6a52] dark:hover:bg-[#5eead4] sm:py-3.5"
              >
                {t.posAdd} — {money(selected.price + toppingPrice(toppings))}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
