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
    <section className="mx-auto max-w-2xl space-y-6">
      <LinkButton to="/menu">Voltar para o cardápio</LinkButton>

      <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">
          Seu Carrinho
        </h2>

        <ul className="mt-4 divide-y divide-stone-100 border-b border-stone-200">
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Button to="/order/new" variant="primary">
            Fazer pedido
          </Button>

          <Button variant="secondary" onClick={() => dispatch(clearCart())}>
            Limpar carrinho
          </Button>
        </div>
      </div>
    </section>
  );
}
