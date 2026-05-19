import { Transaction, TransactionType } from "../domain/schema.js";

export const formFields: Record<TransactionType, string[]> = {
  PAID_IN_CAPITAL: ["companyId", "investorId", "shares", "pricePerShare", "amountKrw", "issuedSharesAfter"],
  SECONDARY_TRANSFER: [
    "companyId",
    "investorId",
    "sellerInvestorId",
    "shares",
    "pricePerShare",
    "amountKrw",
    "issuedSharesAfter"
  ],
  RCPS_ISSUANCE: [
    "companyId",
    "investorId",
    "shares",
    "pricePerShare",
    "amountKrw",
    "issuedSharesAfter",
    "rcpsConversionRatio",
    "rcpsMaturityDate"
  ]
};

export function parseTransaction(raw: Record<string, string | number>): Transaction {
  return {
    id: String(raw.id),
    companyId: String(raw.companyId),
    type: String(raw.type) as TransactionType,
    investorId: String(raw.investorId),
    sellerInvestorId: raw.sellerInvestorId ? String(raw.sellerInvestorId) : undefined,
    shares: Number(raw.shares),
    pricePerShare: Number(raw.pricePerShare),
    amountKrw: Number(raw.amountKrw),
    issuedSharesAfter: Number(raw.issuedSharesAfter),
    rcpsConversionRatio: raw.rcpsConversionRatio ? Number(raw.rcpsConversionRatio) : undefined,
    rcpsMaturityDate: raw.rcpsMaturityDate ? String(raw.rcpsMaturityDate) : undefined
  };
}
