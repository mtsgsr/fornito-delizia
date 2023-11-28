const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

export type Cart = {
  id: number;
  name: string;
  quantity: number;
  unit_price: number;
  total: number;
};

type MenuResponse = {
  id: number;
  name: string;
  image_url: string;
  ingredients: string[];
  size?: string;
  price: number;
  sold_out: boolean;
};

type OrderResponse = {
  id: string;
  status: string;
  priority: boolean;
  priority_price: number;
  order_price: number;
  estimated_delivery: string;
  cart: Cart[];
};

type NewOrder = {
  customer: string;
  phone: string;
  address: string;
  cart: Cart[];
  order_price: number;
  priority_price: number;
  estimated_delivery: string;
  priority: boolean;
};

export async function getMenu(): Promise<MenuResponse> {
  const response = await fetch(`${API_URL}/menu?apikey=${API_KEY}`);

  if (!response.ok) throw new Error("Failed getting menu");

  return await response.json();
}

export async function getOrder(id: string): Promise<OrderResponse> {
  const response = await fetch(
    `${API_URL}/order?apikey=${API_KEY}&id=eq.${id}&select=*`
  );

  if (!response.ok) throw new Error(`Couldn't find order ${id}`);

  const data: OrderResponse[] = await response.json();

  if (data.length === 0) throw new Error(`Couldn't find order ${id}`);

  return data[0];
}

export async function createOrder(newOrder: NewOrder): Promise<OrderResponse> {
  const response = await fetch(`${API_URL}/order?apikey=${API_KEY}`, {
    method: "POST",
    body: JSON.stringify(newOrder),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed creating your order");
  }

  return await response.json();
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
