import { useAppDispatch, useAppSelector } from "../../hooks";
import { Cart } from "../../types/Cart";
import Button from "../../ui/Button";
import { formatCurrency } from "../../utils/helpers";
import ItemQuantity from "../cart/ItemQuantity";
import { addItem, deleteItem, getCurrentQuantityById } from "../cart/cartSlice";

type Pizza = {
  id: number;
  name: string;
  image_url: string;
  ingredients: string[];
  size?: string;
  price: number;
  sold_out: boolean;
};

export default function MenuItem({ pizza }: { pizza: Pizza }) {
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
    <li className="flex flex-col gap-4 py-2 sm:flex-row">
      <img
        src={image_url}
        alt={name}
        className={`h-24 ${
          sold_out ? "opacity-70 grayscale" : ""
        } object-cover`}
      />
      <div className="flex grow flex-col pt-0.5">
        <p className="font-medium">{name}</p>
        <p className="text-sm capitalize italic text-stone-500">
          {ingredients.join(", ")}
        </p>
        <div className="mt-auto flex flex-col gap-4 justify-between sm:flex-row sm:items-center">
          {!sold_out ? (
            <p className="text-sm">{formatCurrency(price)}</p>
          ) : (
            <p className="text-sm font-medium uppercase text-stone-500">
              Indisponível
            </p>
          )}

          {isInCart && (
            <div className="flex items-center gap-3 sm:gap-8">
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
              Adicionar ao carrinho
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}
