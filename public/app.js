(function () {
"use strict";

const NETS = {
  trc20: { label: "TRC20 · Tron", addr: "TQn9VhRk3xLmWpB7cYd2FgHs4JtUaZ8eNv" },
  erc20: { label: "ERC20 · Ethereum", addr: "0x7b3C9d1E4fA6a82B5c0D9eF3a17C4b28D6e05F91" },
  btc:   { label: "BTC · Bitcoin", addr: "bc1q9x2v7k4m8pz3l5n6r0t2w8y4u7s1a3d5f6g0h2" },
};

const TG = "https://t.me/REPLACE_HANDLE";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = n => n.toLocaleString("en-US");
const guard = (name, fn) => { try { fn(); } catch (e) { console.warn("[aureon]", name, e); } };

addEventListener("error", e => console.warn("[aureon] uncaught", e.message));

/* 1. theme */
guard("theme", () => {
  const root = document.documentElement;
  const btn = document.getElementById("theme");
  const meta = document.querySelector('meta[name="theme-color"]');
  const paint = t => { if (meta) meta.content = t === "dark" ? "#05080a" : "#f4f2ee"; };

  try {
    if (localStorage.getItem("aureon_theme") === "dark") { root.dataset.theme = "dark"; paint("dark"); }
  } catch (e) {}

  if (!btn) return;
  btn.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  btn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    paint(next);
    try { localStorage.setItem("aureon_theme", next); } catch (e) {}
    btn.setAttribute("aria-pressed", String(next === "dark"));
  });
});

/* 2. ref capture */
guard("ref", () => {
  let ref = "";
  try {
    const raw = new URLSearchParams(location.search).get("ref") || "";
    ref = raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 16);
    if (ref) localStorage.setItem("aureon_ref", ref);
    else ref = localStorage.getItem("aureon_ref") || "";
  } catch (e) {}
  const link = ref ? TG + "?text=" + encodeURIComponent("ref=" + ref) : TG;
  document.querySelectorAll("[data-tg]").forEach(a => { a.href = link; });
});

/* 3. network tabs + copy */
guard("funding", () => {
  const addrEl = document.getElementById("addr");
  if (!addrEl) return;
  const netEl = document.getElementById("addr-net");
  const qrEl = document.getElementById("qr");
  const copyBtn = document.getElementById("copy");
  const tabs = document.querySelectorAll(".net-tab");

  const select = net => {
    const n = NETS[net];
    if (!n) return;
    addrEl.textContent = n.addr;
    if (netEl) netEl.textContent = n.label;
    if (qrEl) qrEl.textContent = "QR from live address";
    tabs.forEach(t => t.setAttribute("aria-selected", String(t.dataset.net === net)));
    if (copyBtn) { copyBtn.dataset.copied = "false"; copyBtn.textContent = "Copy"; }
  };
  tabs.forEach(t => t.addEventListener("click", () => select(t.dataset.net)));
  select("trc20");

  if (!copyBtn) return;
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(addrEl.textContent);
      copyBtn.dataset.copied = "true";
      copyBtn.textContent = "Copied";
      setTimeout(() => { copyBtn.dataset.copied = "false"; copyBtn.textContent = "Copy"; }, 1600);
    } catch (e) {
      copyBtn.textContent = "Select manually";
    }
  });
});

/* ---- ledger: SAMPLE DATA. Replace with a fetch when the watcher lands. ---- */
const LEDGER_END = "2026-12-26";
const LEDGER_PCTS = [
  0.12, 0.14, 0.11, 0.15, 0.13, 0.12, 0.12, 0.10, 0.14, 0.13,
  0.12, 0.15, 0.11, 0.14, 0.13, 0.12, 0.12, 0.10, 0.13, 0.14,
  0.12, 0.14, 0.11, 0.13, 0.14, 0.12, 0.15, 0.10, 0.13, 0.14
];
const LEDGER_TOTAL = LEDGER_PCTS.reduce((a, b) => a + b, 0);

/* 4. ledger table */
guard("table", () => {
  const body = document.getElementById("ledger-body");
  if (!body) return;
  const end = new Date(LEDGER_END + "T00:00:00Z");
  let bal = 1000;
  LEDGER_PCTS.forEach((pct, i) => {
    bal *= 1 + pct / 100;
    const d = new Date(end.getTime() - i * 864e5);
    const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${date}</td><td class="up">+${pct.toFixed(2)}%</td><td>$${bal.toFixed(2)}</td>`;
    body.appendChild(tr);
  });
  const out = document.getElementById("ledger-total");
  if (out) out.textContent = `+${LEDGER_TOTAL.toFixed(2)}% over 30 days`;
});

/* 5. chart */
guard("chart", () => {
  const line = document.getElementById("dl");
  const area = document.getElementById("da");
  if (!line || !area) return;
  const W = 340, H = 116, pad = 6;
  let bal = 1000, hi = 1000;
  const pts = LEDGER_PCTS.map(p => { bal *= 1 + p / 100; if (bal > hi) hi = bal; return bal; });
  const span = hi - 1000 || 1;
  const c = pts.map((v, i) => [i / (pts.length - 1) * W, H - pad - (v - 1000) / span * (H - pad * 2)]);
  const d = c.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1));
  line.setAttribute("d", "M" + d.join("L"));
  area.setAttribute("d", "M0 " + H + "L" + d.join("L") + "L" + W + " " + H + "Z");
  const tot = document.getElementById("chart-total");
  if (tot) tot.textContent = `+${LEDGER_TOTAL.toFixed(2)}%`;
});

/* 6. deposit feed */
guard("feed", () => {
  const feedEl = document.getElementById("feed");
  const sheetEl = document.getElementById("ledger-sheet");
  if (!feedEl || !sheetEl) return;

  const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  const HEX = "0123456789abcdef";
  const BECH = "023456789acdefghjklmnpqrstuvwxyz";
  const pick = (set, n) => Array.from({ length: n }, () => set[Math.floor(Math.random() * set.length)]).join("");

  const makeAddr = () => {
    const r = Math.random();
    if (r < 0.42) return "T" + pick(B58, 32);
    if (r < 0.76) return "0x" + pick(HEX, 40);
    return "bc1q" + pick(BECH, 38);
  };
  const makeAmount = () => {
    const r = Math.random();
    if (r < 0.58) return 250 + Math.floor(Math.random() * 750);
    if (r < 0.84) return 1000 + Math.floor(Math.random() * 4000);
    if (r < 0.96) return 5000 + Math.floor(Math.random() * 20000);
    return 25000 + Math.floor(Math.random() * 15000);
  };
  const tierFor = v => v < 1000 ? ["Core", "core"] : v < 5000 ? ["Prime", ""] : v < 25000 ? ["Signature", "sig"] : ["Private", ""];

  let timer = null, seeded = false;

  const buildRow = (addr, amount, tier, cls, ago) => {
    const li = document.createElement("li");
    li.innerHTML = `<i>${ago}</i><span class="a">${addr.slice(0, 6)}…${addr.slice(-4)}</span>` +
      `<span class="tag ${cls}">${tier}</span><b>$${fmt(amount)}</b>`;
    return li;
  };

  const countUp = (el, target) => {
    if (reduce) { el.textContent = "$" + fmt(target); return; }
    const t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, (t - t0) / 600);
      el.textContent = "$" + fmt(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  };

  const seed = () => {
    if (seeded) return;
    seeded = true;
    [[12840, "Signature", "sig", "3m"], [640, "Core", "core", "7m"],
     [3120, "Prime", "", "12m"], [27400, "Private", "", "19m"]]
      .forEach(([amt, tier, cls, ago]) => feedEl.appendChild(buildRow(makeAddr(), amt, tier, cls, ago)));
  };

  const add = () => {
    const amount = makeAmount();
    const [tier, cls] = tierFor(amount);
    const li = buildRow(makeAddr(), amount, tier, cls, "now");
    const b = li.querySelector("b");
    if (!reduce) { b.textContent = "$0"; countUp(b, amount); }
    li.classList.add("in");
    feedEl.prepend(li);
    while (feedEl.children.length > 5) feedEl.lastElementChild.remove();
    setTimeout(() => li.classList.remove("in"), 500);
  };

  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(() => { add(); schedule(); }, 5000 + Math.random() * 6000);
  };
  const run = () => { if (sheetEl.open && !reduce && !document.hidden) schedule(); };
  const halt = () => clearTimeout(timer);

  document.addEventListener("visibilitychange", () => { document.hidden ? halt() : run(); });
  sheetEl.addEventListener("close", halt);
  sheetEl.addEventListener("aureon:open", () => { seed(); run(); });
});

/* 7. sheet control */
guard("sheet", () => {
  const sheetEl = document.getElementById("ledger-sheet");
  const openBtn = document.getElementById("open-ledger");
  if (!sheetEl || !openBtn) return;

  const open = () => {
    if (!sheetEl.open) sheetEl.showModal();
    sheetEl.dispatchEvent(new Event("aureon:open"));
  };
  openBtn.addEventListener("click", e => { e.preventDefault(); open(); });
  sheetEl.addEventListener("click", e => { if (e.target === sheetEl) sheetEl.close(); });
  const x = sheetEl.querySelector(".sheet-x");
  if (x) x.addEventListener("click", () => sheetEl.close());
  if (location.hash === "#ledger") open();
});