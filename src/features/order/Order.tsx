import { useLoaderData } from "react-router-dom";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";
import { Order } from "../../types/Order";
import OrderItem from "./OrderItem";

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
    <div className="space-y-8 px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Status do pedido #{id}</h2>

        <div className="space-x-2">
          {priority && (
            <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-red-50">
              Prioridade
            </span>
          )}
          <span className="rounded-full bg-green-500 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-green-50">
            {status === "preparing" ? "Preparando pedido" : "Entregue"}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-200 px-6 py-5">
        <p className="font-medium">
          {deliveryIn >= 0
            ? `${calcMinutesLeft(estimatedDelivery)} restantes`
            : "Pedido entregue"}
        </p>
        <p className="text-xs text-stone-500">
          (Previsão de entrega: {formatDate(estimatedDelivery)})
        </p>
      </div>

      <ul className="dive-stone-200 divide-y border-b border-t">
        {cart.map(item => (
          <OrderItem key={item.id} item={item} />
        ))}
      </ul>

      <div className="space-y-2 bg-stone-200 px-6 py-5">
        <p className="text-sm font-medium text-stone-600">
          Valor do pedido: {formatCurrency(orderPrice)}
        </p>
        {priority && (
          <p className="text-sm font-medium text-stone-600">
            Valor da prioridade: {formatCurrency(priorityPrice)}
          </p>
        )}
        <p className="font-bold">
          Total a ser pago: {formatCurrency(orderPrice + priorityPrice)}
        </p>
      </div>
    </div>
  );
}
