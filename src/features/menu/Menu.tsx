import React from "react";
import { useLoaderData } from "react-router-dom";
import MenuItem from "./MenuItem";

type Menu = {
  id: number;
  name: string;
  image_url: string;
  ingredients: string[];
  size?: string;
  price: number;
  sold_out: boolean;
};

export default function Menu() {
  const menu = useLoaderData() as Menu[];
  const [size, setSize] = React.useState("medium");

  return (
    <section className="flex flex-col gap-4 mt-4 px-4 py-3 sm:px-6 lg:p-0">
      <label htmlFor="pizza-size" className="uppercase text-stone-400">
        Tamanho
      </label>
      <select
        id="pizza-size"
        aria-label="Pizza size"
        value={size}
        onChange={e => setSize(e.target.value)}
        className="w-full border rounded-full p-2.5 accent-yellow-400 focus:outline-none focus:ring focus:ring-yellow-400"
      >
        <option value="medium">Médio</option>
        <option value="large">Grande</option>
        <option value="extra_large">Gigante</option>
      </select>
      <ul className="divide-y divide-stone-200 px-2">
        {menu
          .filter(pizza => pizza.size === size)
          .sort((pizza1, pizza2) => pizza1.price - pizza2.price)
          .map(pizza => (
            <MenuItem key={pizza.id} pizza={pizza} />
          ))}
      </ul>
    </section>
  );
}
