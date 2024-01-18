import { Menu } from "../types/Menu";
import { Neighborhood } from "../types/Neighborhood";
import { NewOrder, Order } from "../types/Order";

const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

export async function getMenu(): Promise<Menu> {
  const response = await fetch(`${API_URL}/menu`, {
    headers: {
      "Content-Type": "application/json",
      apikey: API_KEY,
    },
  });

  if (!response.ok) throw new Error("Failed getting menu");

  return await response.json();
}

export async function getOrder(id: string): Promise<Order> {
  const response = await fetch(`${API_URL}/order?id=eq.${id}&select=*`, {
    headers: {
      "Content-Type": "application/json",
      apikey: API_KEY,
      Accept: "application / vnd.pgrst.object + json",
    },
  });

  if (!response.ok) throw new Error(`Couldn't find order ${id}`);

  const data: Order = await response.json();

  return data;
}

export async function createOrder(newOrder: NewOrder): Promise<Order> {
  const response = await fetch(`${API_URL}/order`, {
    method: "POST",
    body: JSON.stringify(newOrder),
    headers: {
      "Content-Type": "application/json",
      apikey: API_KEY,
      Prefer: "return=representation",
      Accept: "application / vnd.pgrst.object + json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed creating your order");
  }

  const data: Order = await response.json();

  return data;
}

export async function updateOrder(id: string, updatedObj: Partial<Order>) {
  const response = await fetch(`${API_URL}/order?id=eq.${id}`, {
    method: "PATCH",
    body: JSON.stringify(updatedObj),
    headers: {
      "Content-Type": "application/json",
      apikey: API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error("Failed updating your order");
  }
}

export async function getNeighborhoods(): Promise<Neighborhood> {
  const response = await fetch(`${API_URL}/neighborhood`, {
    headers: {
      "Content-Type": "application/json",
      apikey: API_KEY,
    },
  });

  if (!response.ok) throw new Error("Failed getting neighborhoods");

  return await response.json();
}
