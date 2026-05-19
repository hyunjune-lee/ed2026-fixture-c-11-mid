import { Store } from "./domain/store.js";
import { dashboard } from "./dashboard.js";
import { compareNeonAmounts } from "./reconciliation/neon.js";

export const toolNames = ["portfolio_dashboard", "neon_compare"];

export function callTool(name: string, store: Store) {
  if (name === "portfolio_dashboard") {
    return dashboard(store);
  }
  if (name === "neon_compare") {
    return compareNeonAmounts(store);
  }
  throw new Error(`Unknown tool ${name}`);
}
