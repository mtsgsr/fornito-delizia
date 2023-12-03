import Button from "../../ui/Button";
import LinkButton from "../../ui/LinkButton";
import CartItem from "./CartItem";

// For dev purposes
const fakeCart = [
  {
    id: 12,
    name: "Mediterranean",
    quantity: 2,
    unit_price: 16,
    total: 32,
  },
  {
    id: 6,
    name: "Vegetale",
    quantity: 1,
    unit_price: 13,
    total: 13,
  },
  {
    id: 11,
    name: "Spinach and Mushroom",
    quantity: 1,
    unit_price: 15,
    total: 15,
  },
];

export default function Cart() {
  const cart = fakeCart;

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

        <Button variant="secondary">Limpar carrinho</Button>
      </div>
    </section>
  );
}
