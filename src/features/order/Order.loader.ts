import { Params } from "react-router-dom";
import { getOrder } from "../../services/apiRestaurant";

export async function loader({ params }: { params: Params }) {
  if (!params.orderId) return null;
  const order = await getOrder(params.orderId);
  return order;
}
