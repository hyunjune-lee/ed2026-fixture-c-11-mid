import seed from "../../data/seed.json" with { type: "json" };
import { Store } from "../domain/store.js";
import { SeedData } from "../domain/schema.js";

export function compareNeonAmounts(store: Store, data: SeedData = seed as SeedData) {
  return data.neonLedger.flatMap((record) => {
    const tx = store.listTransactions(record.companyId).find((transaction) => transaction.id === record.transactionId);
    if (!tx) {
      return [{ source: "NEON", transactionId: record.transactionId, status: "MISSING_IN_APP" }];
    }
    if (tx.amountKrw !== record.amountKrw) {
      return [{ source: "NEON", transactionId: record.transactionId, status: "AMOUNT_DIFF", app: tx.amountKrw, neon: record.amountKrw }];
    }
    return [];
  });
}

export function compareDartDisclosures() {
  return [{ source: "DART", status: "TODO", message: "DART issued share and ownership comparison was not finished." }];
}
