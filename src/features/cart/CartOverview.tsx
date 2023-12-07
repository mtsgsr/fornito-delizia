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
    <div className="flex items-center justify-between bg-stone-800 px-4 py-4 text-sm uppercase text-stone-200 sm:px-6 md:text-base">
      <p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
        <span>{cartQuantity}</span>
        <span>{formatCurrency(cartPrice)}</span>
      </p>
      <Link to="/cart">Carrinho &rarr;</Link>
    </div>
  );
}
