import { Link } from "react-router-dom";
import { useAppSelector } from "../../hooks";
import { getCartQuantity, getCartPrice } from "./cartSlice";
import { formatCurrency } from "../../utils/helpers";

export default function CartOverview() {
  const cartQuantity = useAppSelector(getCartQuantity);
  const cartPrice = useAppSelector(getCartPrice);

  if (cartQuantity === 0) {
    return null;
  }

  return (
    <div className="sticky bottom-0 z-30 border-t border-stone-700/60 bg-stone-900/95 text-stone-100 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3 text-sm sm:gap-5 sm:text-base">
          <span className="rounded-full bg-yellow-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-yellow-400">
            {cartQuantity} {cartQuantity === 1 ? "pizza" : "pizzas"}
          </span>
          <span className="font-bold text-white">
            {formatCurrency(cartPrice)}
          </span>
        </div>

        <Link
          to="/cart"
          className="rounded-full bg-yellow-400 px-4 py-2 text-xs font-bold uppercase tracking-wide text-stone-900 transition-colors hover:bg-yellow-300 sm:px-5 sm:text-sm"
        >
          Abrir carrinho
        </Link>
      </div>
    </div>
  );
}
