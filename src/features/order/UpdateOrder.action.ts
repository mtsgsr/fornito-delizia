import { ActionFunctionArgs } from "react-router-dom";
import { updateOrder } from "../../services/apiRestaurant";

export async function action({ params }: ActionFunctionArgs) {
  if (!params.orderId) return null;
  const data = { priority: true };
  await updateOrder(params.orderId, data);
  return null;
}
