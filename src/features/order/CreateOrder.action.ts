import { ActionFunctionArgs, redirect } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import store from "../../store";
import { Cart } from "../../types/Cart";
import { Order, OrderError } from "../../types/Order";
import { clearCart } from "../cart/cartSlice";

const isValidPhone = (phone: string) => /\d{11}/.test(phone);

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  const houseNumber = data.house_number || "SN";

  const order = {
    customer: data.customer as string,
    phone: String(data.phone).replace(/\D+/g, ""),
    address: `${data.street} ${houseNumber}`,
    cart: JSON.parse(data.cart as string) as Cart[],
    order_price: data.order_price as unknown as number,
    priority: data.priority === "on",
    payment_method: data.payment_method as Order["payment_method"],
    neighborhood_id: Number(data.neighborhood) as number,
  };

  const errors: OrderError = {};

  if (!isValidPhone(order.phone)) {
    errors.phone = "Número de telefone inválido";
  }

  if (Object.keys(errors).length > 0) {
    return errors;
  }

  const newOrder = await createOrder(order);

  store.dispatch(clearCart());

  return redirect(`/order/${newOrder.id}`);
}
