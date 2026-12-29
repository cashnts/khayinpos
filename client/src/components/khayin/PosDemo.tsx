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
  CreditCard,
  Banknote,
  Smartphone,
  RotateCcw,
} from "lucide-react";
import {
  MENU,
  MENU_CATEGORIES,
  SUGAR_LEVELS,
  ICE_LEVELS,
  TOPPINGS,
  money,
  type MenuCategory,
  type MenuItem,
} from "./data";

type CartLine = {
  key: string;
  item: MenuItem;
  qty: number;
  sugar: string;
  ice: string;
  toppings: string[];
  unitPrice: number;
};

const TAX_RATE = 0.0825;

export default function PosDemo() {
  const [category, setCategory] = useState<MenuCategory>("Milk Tea");
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [sugar, setSugar] = useState<string>("50%");
  const [ice, setIce] = useState<string>("Regular");
  const [toppings, setToppings] = useState<string[]>(["boba"]);
  const [cart, setCart] = useState<CartLine[]>([
    {
      key: "seed-1",
      item: MENU["Milk Tea"][1],
      qty: 1,
      sugar: "50%",
      ice: "Less ice",
      toppings: ["boba"],
      unitPrice: MENU["Milk Tea"][1].price + 0.6,
    },
  ]);
  const [offline, setOffline] = useState(false);
  const [paid, setPaid] = useState(false);
  const [payMethod, setPayMethod] = useState<"card" | "cash" | "tap">("card");
  const [orderNo, setOrderNo] = useState(1047);

  const subtotal = useMemo(() => cart.reduce((s, l) => s + l.unitPrice * l.qty, 0), [cart]);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const count = cart.reduce((s, l) => s + l.qty, 0);

  const toppingPrice = (ids: string[]) =>
    ids.reduce((s, id) => s + (TOPPINGS.find((t) => t.id === id)?.price ?? 0), 0);

  const openItem = (item: MenuItem) => {
    setSelected(item);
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
      qty: 1,
      sugar,
      ice,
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
      qty: 1,
      sugar: "50%",
      ice: "Regular",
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
    ids.map((id) => TOPPINGS.find((t) => t.id === id)?.name).filter(Boolean).join(", ");

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_24px_60px_-24px_rgba(16,32,26,0.25)]">
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-border bg-[#f7f8f3] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="font-mono text-xs text-muted-foreground">pos.khayin.app — Sugarlane Tea, Counter 1</span>
        <button
          type="button"
          onClick={() => setOffline((v) => !v)}
          aria-pressed={offline}
          className={`ml-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
            offline
              ? "border-amber-300 bg-amber-50 text-amber-800"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
          title="Toggle offline mode to preview it"
        >
          {offline ? <WifiOff className="h-3.5 w-3.5" /> : <Wifi className="h-3.5 w-3.5" />}
          {offline ? "Offline — still selling" : "Online"}
        </button>
      </div>

      <div className="grid md:grid-cols-[1fr_300px]">
        {/* Menu side */}
        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Menu categories">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                  category === cat
                    ? "bg-foreground text-white"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto hidden items-center gap-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> Tap a drink to customize
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {MENU[category].map((item) => (
              <div key={item.id} className="group relative">
                <button
                  type="button"
                  onClick={() => openItem(item)}
                  className="flex h-full w-full flex-col items-start gap-2 rounded-xl border border-border bg-white p-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.tone}`}>
                    <CupSoda className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-[13px] font-semibold leading-tight text-foreground">{item.name}</span>
                  <span className="mt-auto flex w-full items-center justify-between">
                    <span className="font-mono text-[13px] font-semibold text-foreground">{money(item.price)}</span>
                    {item.tag && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        {item.tag}
                      </span>
                    )}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => quickAdd(item)}
                  aria-label={`Quick add ${item.name}`}
                  className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-white opacity-0 shadow transition-opacity hover:bg-primary group-hover:opacity-100 focus:opacity-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
            Try it: build an order, toggle <span className="font-semibold text-amber-700">Offline</span> above, then
            charge it. This is a live demo — nothing is charged.
          </p>
        </div>

        {/* Cart side */}
        <div className="flex flex-col border-t border-border bg-[#fcfdf9] md:border-l md:border-t-0">
          <div className="flex items-center justify-between px-4 pb-1 pt-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
              <ReceiptText className="h-4 w-4 text-primary" /> Current order
            </h3>
            <span className="font-mono text-[11px] text-muted-foreground">#{orderNo}</span>
          </div>

          <div className="max-h-56 flex-1 space-y-2.5 overflow-y-auto px-4 py-2 md:max-h-none">
            {cart.length === 0 && !paid && (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <CupSoda className="h-8 w-8 text-muted-foreground/50" />
                <p className="mt-2 text-sm text-muted-foreground">No drinks yet — tap the menu to start.</p>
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
                  className="rounded-lg border border-border bg-white p-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[13px] font-semibold leading-snug text-foreground">{line.item.name}</p>
                    <p className="font-mono text-[13px] font-semibold text-foreground">
                      {money(line.unitPrice * line.qty)}
                    </p>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                    Sugar {line.sugar} · {line.ice}
                    {line.toppings.length > 0 && ` · +${toppingNames(line.toppings)}`}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => changeQty(line.key, -1)}
                      aria-label={`Decrease quantity of ${line.item.name}`}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-white text-foreground hover:bg-accent"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center font-mono text-xs font-semibold">{line.qty}</span>
                    <button
                      type="button"
                      onClick={() => changeQty(line.key, 1)}
                      aria-label={`Increase quantity of ${line.item.name}`}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-white text-foreground hover:bg-accent"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCart((c) => c.filter((l) => l.key !== line.key))}
                      aria-label={`Remove ${line.item.name}`}
                      className="ml-auto flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600"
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
                <dt>Subtotal ({count} {count === 1 ? "item" : "items"})</dt>
                <dd>{money(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <dt>Tax 8.25%</dt>
                <dd>{money(tax)}</dd>
              </div>
              <div className="flex justify-between pt-1 text-[15px] font-bold text-foreground">
                <dt>Total</dt>
                <dd>{money(total)}</dd>
              </div>
            </dl>

            {paid ? (
              <div className="mt-3">
                <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white">
                  <Check className="h-4.5 w-4.5" /> Paid — order #{orderNo} sent to kitchen
                </div>
                <button
                  type="button"
                  onClick={resetDemo}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  <RotateCcw className="h-4 w-4" /> New order
                </button>
              </div>
            ) : (
              <>
                <div className="mt-3 grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Payment method">
                  {(
                    [
                      { id: "card", label: "Card", icon: CreditCard },
                      { id: "cash", label: "Cash", icon: Banknote },
                      { id: "tap", label: "Tap", icon: Smartphone },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      role="radio"
                      aria-checked={payMethod === m.id}
                      onClick={() => setPayMethod(m.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                        payMethod === m.id
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-white text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <m.icon className="h-3.5 w-3.5" /> {m.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={charge}
                  disabled={cart.length === 0}
                  className="mt-2 w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0b6a52] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Charge {money(total)}
                </button>
              </>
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
              className="w-full max-w-md rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`Customize ${selected.name}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-foreground">{selected.name}</h3>
                  <p className="font-mono text-sm text-muted-foreground">{money(selected.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full px-2.5 py-1 text-xs font-semibold text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  Cancel
                </button>
              </div>

              <p className="eyebrow mt-5 text-muted-foreground">Sugar level</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SUGAR_LEVELS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSugar(s)}
                    aria-pressed={sugar === s}
                    className={`rounded-full px-3.5 py-2 font-mono text-[13px] font-semibold transition-colors ${
                      sugar === s ? "bg-foreground text-white" : "bg-muted text-foreground hover:bg-accent"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <p className="eyebrow mt-5 text-muted-foreground">Ice</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {ICE_LEVELS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setIce(s)}
                    aria-pressed={ice === s}
                    className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                      ice === s ? "bg-foreground text-white" : "bg-muted text-foreground hover:bg-accent"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <p className="eyebrow mt-5 text-muted-foreground">Toppings</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {TOPPINGS.map((t) => {
                  const on = toppings.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() =>
                        setToppings((prev) => (on ? prev.filter((x) => x !== t.id) : [...prev, t.id]))
                      }
                      aria-pressed={on}
                      className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                        on ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-accent"
                      }`}
                    >
                      {t.name} <span className="font-mono text-[11px] opacity-80">+{money(t.price)}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={addSelected}
                className="mt-6 w-full rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0b6a52]"
              >
                Add to order — {money(selected.price + toppingPrice(toppings))}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
