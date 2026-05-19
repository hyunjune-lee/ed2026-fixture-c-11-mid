import seed from "../../data/seed.json" with { type: "json" };
import { Company, Position, SeedData, Transaction } from "./schema.js";

export class Store {
  private companies: Company[];
  private positions: Position[];
  private transactions: Transaction[];

  constructor(data: SeedData = seed as SeedData) {
    this.companies = data.companies.map((item) => ({ ...item }));
    this.positions = data.positions.map((item) => ({ ...item }));
    this.transactions = data.transactions.map((item) => ({ ...item }));
  }

  listCompanies(): Company[] {
    return this.companies.map((company) => ({ ...company }));
  }

  listPositions(companyId?: string): Position[] {
    return this.positions.filter((position) => !companyId || position.companyId === companyId).map((position) => ({ ...position }));
  }

  listTransactions(companyId?: string): Transaction[] {
    return this.transactions
      .filter((transaction) => !companyId || transaction.companyId === companyId)
      .map((transaction) => ({ ...transaction }));
  }

  createTransaction(transaction: Transaction) {
    const errors = validateBasic(transaction, this.positions);
    if (errors.length > 0) {
      throw new Error(errors.join("; "));
    }

    this.transactions.push({ ...transaction });
    this.applyPositionChange(transaction);
  }

  updateTransaction(id: string, patch: Partial<Transaction>) {
    const index = this.transactions.findIndex((transaction) => transaction.id === id);
    if (index < 0) {
      throw new Error(`Unknown transaction ${id}`);
    }
    this.transactions[index] = { ...this.transactions[index], ...patch };
  }

  deleteTransaction(id: string) {
    this.transactions = this.transactions.filter((transaction) => transaction.id !== id);
  }

  private applyPositionChange(transaction: Transaction) {
    if (transaction.type === "SECONDARY_TRANSFER" && transaction.sellerInvestorId) {
      const seller = this.findPosition(transaction.companyId, transaction.sellerInvestorId);
      seller.shares -= transaction.shares;
    }

    const buyer = this.findPosition(transaction.companyId, transaction.investorId);
    buyer.shares += transaction.shares;
    buyer.amountKrw += transaction.amountKrw;

    const company = this.companies.find((item) => item.id === transaction.companyId);
    if (company) {
      company.issuedShares = transaction.issuedSharesAfter;
    }
  }

  private findPosition(companyId: string, investorId: string): Position {
    let position = this.positions.find((item) => item.companyId === companyId && item.investorId === investorId);
    if (!position) {
      position = { companyId, investorId, shares: 0, amountKrw: 0 };
      this.positions.push(position);
    }
    return position;
  }
}

export function validateBasic(transaction: Transaction, positions: Position[]): string[] {
  const errors: string[] = [];
  if (transaction.shares <= 0) {
    errors.push("shares must be positive");
  }
  if (transaction.amountKrw <= 0) {
    errors.push("amount must be positive");
  }
  if (transaction.amountKrw !== transaction.shares * transaction.pricePerShare) {
    errors.push("amount does not equal shares times price");
  }

  const projectedShares =
    positions
      .filter((position) => position.companyId === transaction.companyId)
      .reduce((acc, position) => acc + position.shares, 0) +
    (transaction.type === "SECONDARY_TRANSFER" ? 0 : transaction.shares);

  if (projectedShares !== transaction.issuedSharesAfter) {
    errors.push("issued share total mismatch");
  }

  return errors;
}
