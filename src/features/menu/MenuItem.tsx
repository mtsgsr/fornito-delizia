import Button from "../../ui/Button";
import { formatCurrency } from "../../utils/helpers";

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
  const { name, image_url, ingredients, price, sold_out } = pizza;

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

          <Button type="button" variant="small">
            Adicionar ao carrinho
          </Button>
        </div>
      </div>
    </li>
  );
}
