import React from "react";
import { useFetcher, useLoaderData } from "react-router-dom";
import type { Menu } from "../../types/Menu";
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
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            Acompanhamento
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">
            Pedido #{id}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {priority && (
            <span className="rounded-full bg-red-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-red-700">
              Prioridade
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-green-700">
            {status === "preparing" && (
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            )}
            {status === "preparing" ? "Preparando pedido" : "Entregue"}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-yellow-200/80 bg-yellow-50 px-6 py-4 sm:gap-4">
        <p className="font-semibold text-stone-800">
          {deliveryIn >= 0
            ? `${calcMinutesLeft(estimatedDelivery)} minutos restantes`
            : "Pedido entregue"}
        </p>
        <p className="text-xs font-medium text-stone-500">
          Previsão de entrega: {formatDate(estimatedDelivery)}
        </p>
      </div>

      <ul className="divide-y divide-stone-100 rounded-2xl border border-stone-200/80 bg-white px-6 shadow-sm">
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

      <div className="space-y-2 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-stone-500">
          Forma de pagamento:{" "}
          <span className="font-bold text-stone-800">
            {PAYMENT_METHODS[paymentMethod]}
          </span>
        </p>
        <p className="text-sm font-medium text-stone-500">
          Valor do pedido:{" "}
          <span className="text-stone-800">{formatCurrency(orderPrice)}</span>
        </p>
        {priority && (
          <p className="text-sm font-medium text-stone-500">
            Valor da prioridade:{" "}
            <span className="text-stone-800">
              {formatCurrency(priorityPrice)}
            </span>
          </p>
        )}
        <p className="border-t border-stone-100 pt-3 text-lg font-extrabold text-stone-900">
          Total a ser pago: {formatCurrency(orderPrice + priorityPrice)}
        </p>
      </div>
      {!priority && <UpdateOrder />}
    </div>
  );
}
