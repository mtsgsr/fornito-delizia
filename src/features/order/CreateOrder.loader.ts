import { getNeighborhoods } from "../../services/apiRestaurant";

export async function loader() {
  const neighborhoods = await getNeighborhoods();
  return neighborhoods;
}
