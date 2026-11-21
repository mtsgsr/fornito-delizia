import { Cart } from "./Cart";

export type Order = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  payment_method: "credit_card" | "debit_card" | "cash" | "pix";
  priority: boolean;
  priority_price: number;
  order_price: number;
  estimated_delivery: string;
  cart: Cart[];
  status: string;
  neighborhood_id: number;
};

export type NewOrder = {
  customer: string;
  phone: string;
  address: string;
  cart: Cart[];
  order_price: number;
  priority: boolean;
  payment_method: Order["payment_method"];
  neighborhood_id: number;
};

export type OrderError = {
  phone?: string;
};
