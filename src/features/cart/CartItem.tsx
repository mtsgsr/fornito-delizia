import { Cart } from "../../types/Cart";
import Button from "../../ui/Button";
import { formatCurrency } from "../../utils/helpers";

export default function CartItem({ item }: { item: Cart }) {
  const { name, quantity, unit_price: price } = item as Cart;

  return (
    <li className="py-3 sm:flex sm:items-center sm:justify-between sm:gap-6">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className="flex items-center justify-between sm:gap-6">
        <p className="text-sm font-bold">{formatCurrency(price)}</p>
        <Button type="button" variant="small">
          Remover
        </Button>
      </div>
    </li>
  );
}
