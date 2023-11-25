const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

export async function getMenu() {
  const response = await fetch(`${API_URL}/menu?apikey=${API_KEY}`);

  if (!response.ok) throw new Error("Failed getting menu");

  const data = await response.json();
  return data;
}

export async function getOrder(id: string) {
  const response = await fetch(
    `${API_URL}/order?apikey=${API_KEY}&id=eq.${id}&select=*`
  );

  if (!response.ok) throw new Error(`Couldn't find order ${id}`);

  const data = await response.json();
  return data[0];
}

// export async function createOrder(newOrder) {
//   try {
//     const response = await fetch(`${API_URL}/order?apikey=${API_KEY}`, {
//       method: "POST",
//       body: JSON.stringify(newOrder),
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });
//     if (!response.ok) throw Error();
//     const data = await response.json();
//     return data;
//   } catch (error) {
//     throw new Error("Failed creating your order");
//   }
// }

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
