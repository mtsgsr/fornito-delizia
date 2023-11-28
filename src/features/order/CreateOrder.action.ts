import { ActionFunctionArgs, redirect } from "react-router-dom";
import { Cart, createOrder } from "../../services/apiRestaurant";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const order = {
    customer: data.customer as string,
    phone: data.phone as string,
    address: data.address as string,
    cart: JSON.parse(data.cart as string) as Cart[],
    order_price: data.order_price as unknown as number,
    priority_price: data.priority_price as unknown as number,
    estimated_delivery: new Date().toISOString(),
    priority: data.priority === "on",
  };

  const newOrder = await createOrder(order);
  return redirect(`/order/${newOrder.id}`);
}
