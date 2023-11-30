import { Cart } from "./Cart";

export type Order = {
  id: string;
  status: string;
  priority: boolean;
  priority_price: number;
  order_price: number;
  estimated_delivery: string;
  cart: Cart[];
  customer: string;
  phone: string;
  address: string;
};

export type OrderError = {
  phone?: string;
};
