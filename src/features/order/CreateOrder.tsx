import React from "react";
import { Form, useActionData, useNavigation } from "react-router-dom";
import { OrderError } from "../../types/Order";
import Button from "../../ui/Button";
import { useAppSelector } from "../../hooks";
import { getCart, getCartPrice } from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart";
import { formatCurrency } from "../../utils/helpers";

export default function CreateOrder() {
  const username = useAppSelector(state => state.user.username);
  const [priority, setPriority] = React.useState(false);
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const cart = useAppSelector(getCart);
  const totalCartPrice = useAppSelector(getCartPrice);
  const priorityPrice = priority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;

  const formErrors = useActionData() as OrderError;

  if (!cart.length) {
    return <EmptyCart />;
  }

  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 text-xl font-semibold">
        Digite os dados abaixo para realizar o pedido
      </h2>

      <Form method="POST">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="customer" className="sm:basis-40">
            Nome
          </label>
          <input
            id="customer"
            type="text"
            name="customer"
            defaultValue={username}
            required
            className="input grow"
          />
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="phone" className="sm:basis-40">
            Celular
          </label>
          <div className="grow">
            <input
              id="phone"
              type="tel"
              name="phone"
              required
              className="input w-full"
            />
          </div>
          {formErrors?.phone && (
            <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
              {formErrors.phone}
            </p>
          )}
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="address" className="sm:basis-40">
            Endereço
          </label>
          <div>
            <input
              id="address"
              type="text"
              name="address"
              required
              className="input w-full"
            />
          </div>
        </div>

        <div className="mb-12 flex items-center gap-5">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            onChange={e => setPriority(e.target.checked)}
            className="h-6 w-6 accent-yellow-400 focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2"
          />
          <label htmlFor="priority">Quer prioridade no seu pedido?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input
            type="hidden"
            name="order_price"
            value={cart.reduce((acc, curr) => acc + curr.total, 0)}
          />
          <input
            type="hidden"
            name="priority_price"
            value={
              priority
                ? cart.reduce((acc, curr) => acc + curr.total, 0) * 1.2
                : 0
            }
          />
          <Button disabled={isSubmitting} type="submit" variant="primary">
            {isSubmitting
              ? "Enviando..."
              : `Realizar pedido ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}
