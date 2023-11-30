import React from "react";
import { Form, useActionData, useNavigation } from "react-router-dom";
import { OrderError } from "../../types/Order";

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

export default function CreateOrder() {
  const [priority, setPriority] = React.useState(false);
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const cart = fakeCart;

  const formErrors = useActionData() as OrderError;

  return (
    <div>
      <h2>Realizar pedido</h2>

      <Form method="POST">
        <div>
          <label htmlFor="customer">Nome</label>
          <input id="customer" type="text" name="customer" required />
        </div>

        <div>
          <label htmlFor="phone">Celular</label>
          <div>
            <input id="phone" type="tel" name="phone" required />
          </div>
          {formErrors?.phone && <p className="error">{formErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="address">Endereço</label>
          <div>
            <input id="address" type="text" name="address" required />
          </div>
        </div>

        <div>
          <input
            type="checkbox"
            name="priority"
            id="priority"
            onChange={e => setPriority(e.target.checked)}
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
          <button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Preparando pedido" : "Fazer pedido"}
          </button>
        </div>
      </Form>
    </div>
  );
}
