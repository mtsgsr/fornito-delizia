import React from "react";
import { useFetcher, useLoaderData } from "react-router-dom";
import { Menu } from "../../types/Menu";
import type { Order as OrderType } from "../../types/Order";
import { PAYMENT_METHODS } from "../../utils/constants";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";
import OrderItem from "./OrderItem";
import UpdateOrder from "./UpdateOrder";

export default function Order() {
  const {
    id,
    status,
    payment_method: paymentMethod,
    priority,
    priority_price: priorityPrice,
    order_price: orderPrice,
    estimated_delivery: estimatedDelivery,
    cart,
  } = useLoaderData() as OrderType;
  const fetcher = useFetcher();
  const menu = fetcher.data as Menu[];

  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  React.useEffect(() => {
    if (!fetcher.data && fetcher.state === "idle") fetcher.load("/menu");
  }, [fetcher]);

  return (
    <div className="space-y-8 px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Status do pedido #{id}</h2>

        <div className="flex flex-wrap gap-2">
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

      <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-200 px-6 py-5 sm:gap-4">
        <p className="font-medium">
          {deliveryIn >= 0
            ? `${calcMinutesLeft(estimatedDelivery)} minutos restantes`
            : "Pedido entregue"}
        </p>
        <p className="text-xs text-stone-500">
          Previsão de entrega: {formatDate(estimatedDelivery)}
        </p>
      </div>

      <ul className="dive-stone-200 divide-y border-b border-t">
        {cart.map(item => (
          <OrderItem
            key={item.id}
            item={item}
            isLoadingIngredients={fetcher.state === "loading"}
            ingredients={
              menu?.find(menuItem => menuItem.id === item.id)?.ingredients
            }
          />
        ))}
      </ul>

      <div className="space-y-2 bg-stone-200 px-6 py-5">
        <p className="text-sm font-medium text-stone-600">
          Forma de pagamento:{" "}
          <span className="font-bold">{PAYMENT_METHODS[paymentMethod]}</span>
        </p>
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
      {!priority && <UpdateOrder />}
    </div>
  );
}
