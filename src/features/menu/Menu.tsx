import React from "react";
import { useLoaderData } from "react-router-dom";
import type { Menu as MenuType } from "../../types/Menu";
import MenuItem from "./MenuItem";

const SIZES = [
  { value: "medium", label: "Médio", hint: "6 fatias" },
  { value: "large", label: "Grande", hint: "8 fatias" },
  { value: "extra_large", label: "Gigante", hint: "12 fatias" },
] as const;

export default function Menu() {
  const menu = useLoaderData() as MenuType[];
  const [size, setSize] = React.useState<string>("medium");

  const filteredMenu = menu
    .filter(pizza => pizza.size === size)
    .sort((pizza1, pizza2) => pizza1.price - pizza2.price);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
            Nosso Cardápio
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Escolha o tamanho da sua pizza e monte seu pedido.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Tamanho da pizza"
          className="inline-flex rounded-full border border-stone-200 bg-white p-1 shadow-sm"
        >
          {SIZES.map(option => {
            const isActive = size === option.value;
            return (
              <button
                key={option.value}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSize(option.value)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? "bg-yellow-400 text-stone-900 shadow-sm"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredMenu.map(pizza => (
          <MenuItem key={pizza.id} pizza={pizza} />
        ))}
      </ul>
    </section>
  );
}
