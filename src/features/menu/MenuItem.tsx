import { useAppDispatch, useAppSelector } from "../../hooks";
import type { Cart } from "../../types/Cart";
import type { Menu } from "../../types/Menu";
import Button from "../../ui/Button";
import { formatCurrency } from "../../utils/helpers";
import ItemQuantity from "../cart/ItemQuantity";
import { addItem, deleteItem, getCurrentQuantityById } from "../cart/cartSlice";

export default function MenuItem({ pizza }: { pizza: Menu }) {
  const dispatch = useAppDispatch();
  const { name, image_url, ingredients, price, sold_out } = pizza;
  const currentQuantity = useAppSelector(getCurrentQuantityById(pizza.id));
  const isInCart = currentQuantity > 0;

  const handleAddItem = () => {
    const newItem: Cart = {
      id: pizza.id,
      name: pizza.name,
      quantity: 1,
      unit_price: pizza.price,
      total: pizza.price,
    };
    dispatch(addItem(newItem));
  };

  return (
    <li className="flex gap-4 rounded-2xl border border-stone-200/80 bg-white p-4 shadow-sm transition-all hover:border-yellow-300 hover:shadow-md">
      <img
        src={image_url}
        alt={name}
        className={`h-28 w-28 shrink-0 rounded-xl object-cover ${
          sold_out ? "opacity-60 grayscale" : ""
        }`}
      />
      <div className="flex min-w-0 grow flex-col">
        <div className="flex items-start justify-between gap-2">
          <p className="text-base font-bold text-stone-900">{name}</p>
          {sold_out && (
            <span className="shrink-0 rounded-full bg-stone-200 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-stone-600">
              Esgotado
            </span>
          )}
        </div>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500">
          {ingredients.join(", ")}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          {!sold_out ? (
            <p className="text-base font-extrabold text-stone-900">
              {formatCurrency(price)}
            </p>
          ) : (
            <p className="text-xs font-semibold uppercase text-stone-400">
              Indisponível
            </p>
          )}

          {isInCart && (
            <div className="flex items-center gap-2 sm:gap-3">
              <ItemQuantity id={pizza.id} quantity={currentQuantity} />
              <Button
                type="button"
                variant="small"
                onClick={() => dispatch(deleteItem(pizza.id))}
              >
                Remover
              </Button>
            </div>
          )}

          {!sold_out && !isInCart && (
            <Button type="button" variant="small" onClick={handleAddItem}>
              Adicionar
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}
