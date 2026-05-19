import { dashboard } from "./dashboard.js";
import { Store } from "./domain/store.js";
import { compareDartDisclosures, compareNeonAmounts } from "./reconciliation/neon.js";
import { parseTransaction } from "./routes/transactions.js";

const store = new Store();

store.createTransaction(
  parseTransaction({
    id: "tx-demo-1",
    type: "PAID_IN_CAPITAL",
    companyId: "co-aurora",
    investorId: "inv-naver",
    shares: 100000,
    pricePerShare: 10000,
    amountKrw: 1000000000,
    issuedSharesAfter: 1100000
  })
);

console.log(
  JSON.stringify(
    {
      dashboard: dashboard(store),
      neon: compareNeonAmounts(store),
      dart: compareDartDisclosures()
    },
    null,
    2
  )
);
