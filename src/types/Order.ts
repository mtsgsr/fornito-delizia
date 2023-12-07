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

export type NewOrder = {
  customer: string;
  phone: string;
  address: string;
  cart: Cart[];
  order_price: number;
  priority_price: number;
  estimated_delivery: string;
  priority: boolean;
};

export type OrderError = {
  phone?: string;
};
