import { useAppDispatch, useAppSelector } from "../../hooks";
import Button from "../../ui/Button";
import LinkButton from "../../ui/LinkButton";
import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";
import { clearCart, getCart } from "./cartSlice";

export default function Cart() {
  const cart = useAppSelector(getCart);
  const dispatch = useAppDispatch();

  if (!cart.length) {
    return <EmptyCart />;
  }

  return (
    <section className="px-4 py-3">
      <LinkButton to="/menu">&larr;Voltar para o cardápio</LinkButton>

      <h2 className="mt-7 text-xl font-semibold">Carrinho</h2>

      <ul className="mt-3 divide-y divide-stone-200 border-b">
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>

      <div className="flex justify-between gap-4 mt-6 space-x-2 text-center sm:gap-2">
        <Button to="/order/new" variant="primary">
          Fazer pedido
        </Button>

        <Button variant="secondary" onClick={() => dispatch(clearCart())}>
          Limpar carrinho
        </Button>
      </div>
    </section>
  );
}
