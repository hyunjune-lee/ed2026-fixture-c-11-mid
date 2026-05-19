import { Store } from "./domain/store.js";

export function dashboard(store: Store) {
  return store.listCompanies().map((company) => {
    const positions = store.listPositions(company.id);
    const totalShares = positions.reduce((acc, position) => acc + position.shares, 0);
    return {
      companyId: company.id,
      name: company.name,
      issuedShares: company.issuedShares,
      amountKrw: positions.reduce((acc, position) => acc + position.amountKrw, 0),
      ownership: Object.fromEntries(
        positions.map((position) => [position.investorId, totalShares === 0 ? 0 : Number(((position.shares / totalShares) * 100).toFixed(2))])
      )
    };
  });
}
