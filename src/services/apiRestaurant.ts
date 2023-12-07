import { Menu } from "../types/Menu";
import { Order, NewOrder } from "../types/Order";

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

// export async function updateOrder(id, updateObj) {
//   try {
//     const response = await fetch(`${API_URL}/order/${id}?apikey=${API_KEY}`, {
//       method: "PATCH",
//       body: JSON.stringify(updateObj),
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });
//     if (!response.ok) throw Error();
//     const data = await response.json();
//     return data;
//   } catch (error) {
//     throw new Error("Failed updating your order");
//   }
// }
