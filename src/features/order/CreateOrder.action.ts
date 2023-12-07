import { ActionFunctionArgs, redirect } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import { Cart } from "../../types/Cart";
import { OrderError } from "../../types/Order";
import store from "../../store";
import { clearCart } from "../cart/cartSlice";

const isValidPhone = (phone: string) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    phone
  );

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
    priority: data.priority === "true",
  };

  const errors: OrderError = {};

  if (!isValidPhone(order.phone)) {
    errors.phone = "Invalid phone number";
  }

  if (Object.keys(errors).length > 0) {
    return errors;
  }

  const newOrder = await createOrder(order);

  store.dispatch(clearCart());

  return redirect(`/order/${newOrder.id}`);
}
