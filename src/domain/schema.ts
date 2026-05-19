export type TransactionType = "PAID_IN_CAPITAL" | "SECONDARY_TRANSFER" | "RCPS_ISSUANCE";

export interface Company {
  id: string;
  name: string;
  issuedShares: number;
  ownerEmail: string;
  neonAccount: string;
}

export interface Investor {
  id: string;
  name: string;
}

export interface Position {
  companyId: string;
  investorId: string;
  shares: number;
  amountKrw: number;
}

export interface Transaction {
  id: string;
  companyId: string;
  type: TransactionType;
  investorId: string;
  sellerInvestorId?: string;
  shares: number;
  pricePerShare: number;
  amountKrw: number;
  issuedSharesAfter: number;
  rcpsConversionRatio?: number;
  rcpsMaturityDate?: string;
}

export interface SeedData {
  companies: Company[];
  investors: Investor[];
  positions: Position[];
  transactions: Transaction[];
  neonLedger: Array<{ transactionId: string; companyId: string; amountKrw: number }>;
}
