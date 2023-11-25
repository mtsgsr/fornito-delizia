import { useLoaderData } from "react-router-dom";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";

type Order = {
  id: string;
  status: string;
  priority: boolean;
  priority_price: number;
  order_price: number;
  estimated_delivery: string;
  cart: {
    pizzas: string[];
  };
};

export default function Order() {
  const order = useLoaderData() as Order;
  const {
    id,
    status,
    priority,
    priority_price: priorityPrice,
    order_price: orderPrice,
    estimated_delivery: estimatedDelivery,
    cart,
  } = order;

  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  return (
    <div>
      <div>
        <h2>Status</h2>

        <div>
          {priority && <span>Prioridade</span>}
          <span>
            {status === "preparing" ? "Preparando pedido" : "Entregue"}
          </span>
        </div>
      </div>

      <div>
        <p>
          {deliveryIn >= 0
            ? `${calcMinutesLeft(estimatedDelivery)} restantes`
            : "Pedido entregue"}
        </p>
        <p>(Previsão de entrega: {formatDate(estimatedDelivery)})</p>
      </div>

      <div>
        <p>Valor do pedido: {formatCurrency(orderPrice)}</p>
        {priority && (
          <p>Valor da prioridade: {formatCurrency(priorityPrice)}</p>
        )}
        <p>Total a ser pago: {formatCurrency(orderPrice + priorityPrice)}</p>
      </div>
    </div>
  );
}
