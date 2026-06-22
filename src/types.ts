export interface User {
  uid: string;
  email: string | null;
}

export interface Account {
  id: string;
  name: string;
  type: "checking" | "savings" | "credit" | "investment";
  balance: number;
  currency: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: "inflow" | "outflow";
  category: string;
}

export interface CryptoPrice {
  symbol: string;
  price: number;
  change24h: number;
}
