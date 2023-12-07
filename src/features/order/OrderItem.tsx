import { Cart } from "../../types/Cart";
import { formatCurrency } from "../../utils/helpers";

type OrderItemProps = {
  item: Cart;
  isLoadingIngredients: boolean;
  ingredients: string[] | undefined;
};

function OrderItem({
  item,
  isLoadingIngredients,
  ingredients,
}: OrderItemProps) {
  const { name, quantity, total } = item;

  return (
    <li className="py-3 space-y-1">
      <div className="flex items-center justify-between gap-4 text-sm">
        <p>
          <span className="font-bold">{quantity}&times;</span> {name}
        </p>
        <p className="font-bold">{formatCurrency(total)}</p>
      </div>
      <p className="text-sm capitalize italic text-stone-500">
        {isLoadingIngredients ? "Carregando..." : ingredients?.join(", ")}
      </p>
    </li>
  );
}

export default OrderItem;
