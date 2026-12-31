# Funds path

The route money takes from a payer to the desk's control, and where it leaks at each hop.
Fixes are the minimum that closes the leak without adding a step the payer will skip.

## 1. On-ramp
The payer buys USDT with local currency on an exchange or P2P desk.
- Leak: the exchange holds the KYC and can freeze the withdrawal for review, mid-conversation.
- Fix: tell the payer to buy before they message. Ask which venue they use, so a held withdrawal is expected rather than a surprise.

## 2. Network choice
- Leak: ERC20 costs several dollars in gas, and a wrong-network send needs a manual sweep to recover.
- Fix: default the UI to TRC20. Only surface ERC20 above $1,000, where the fee stops mattering.

## 3. Address
- Leak: one reused address lets anyone cluster every deposit to the desk and total the book.
- Fix: rotate the receiving address per deposit. One address per order code, not one per tier.

## 4. Consolidation
- Leak: paying straight into the settlement wallet links the receiving address to the final destination in a single public hop.
- Fix: consolidate on a schedule, through an intermediate wallet, never per-deposit and never the same day.

## 5. Off-ramp
- Leak: the bank. Every hop above is pseudonymous; the moment funds land in an account, a name attaches.
- Fix: one off-ramp, one name. Splitting across banks creates a trail that contradicts itself.