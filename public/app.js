const NETS = {
  trc20: { label: "TRC20 · Tron", addr: "TQn9VhRk3xLmWpB7cYd2FgHs4JtUaZ8eNv" },
  erc20: { label: "ERC20 · Ethereum", addr: "0x7b3C9d1E4fA6a82B5c0D9eF3a17C4b28D6e05F91" },
  btc:   { label: "BTC · Bitcoin", addr: "bc1q9x2v7k4m8pz3l5n6r0t2w8y4u7s1a3d5f6g0h2" },
};

const addrEl = document.getElementById("addr");
const netEl = document.getElementById("addr-net");
const qrEl = document.getElementById("qr");
const copyBtn = document.getElementById("copy");
const tabs = document.querySelectorAll(".net-tab");

function select(net) {
  const n = NETS[net];
  if (!n) return;
  addrEl.textContent = n.addr;
  netEl.textContent = n.label;
  qrEl.textContent = "QR from live address";
  tabs.forEach(t => t.setAttribute("aria-selected", String(t.dataset.net === net)));
  copyBtn.dataset.copied = "false";
  copyBtn.textContent = "Copy";
}

tabs.forEach(t => t.addEventListener("click", () => select(t.dataset.net)));

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(addrEl.textContent);
    copyBtn.dataset.copied = "true";
    copyBtn.textContent = "Copied";
    setTimeout(() => {
      copyBtn.dataset.copied = "false";
      copyBtn.textContent = "Copy";
    }, 1600);
  } catch {
    copyBtn.textContent = "Select manually";
  }
});

select("trc20");

/* ---- ledger: SAMPLE DATA. Replace with a fetch when the watcher lands. ---- */
const LEDGER_END = "2026-12-26";
const LEDGER_PCTS = [
  0.12, 0.14, 0.11, 0.15, 0.13, 0.12, 0.12, 0.10, 0.14, 0.13,
  0.12, 0.15, 0.11, 0.14, 0.13, 0.12, 0.12, 0.10, 0.13, 0.14,
  0.12, 0.14, 0.11, 0.13, 0.14, 0.12, 0.15, 0.10, 0.13, 0.14
];

(function renderLedger() {
  const body = document.getElementById("ledger-body");
  if (!body) return;

  const end = new Date(LEDGER_END + "T00:00:00Z");
  let bal = 1000;

  LEDGER_PCTS.forEach((pct, i) => {
    bal *= 1 + pct / 100;
    const d = new Date(end.getTime() - i * 864e5);
    const tr = document.createElement("tr");
    const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
    tr.innerHTML = `<td>${date}</td><td class="up">+${pct.toFixed(2)}%</td><td>$${bal.toFixed(2)}</td>`;
    body.appendChild(tr);
  });

  const total = LEDGER_PCTS.reduce((a, b) => a + b, 0);
  const out = document.getElementById("ledger-total");
  if (out) out.textContent = `+${total.toFixed(2)}% over 30 days`;
})();
