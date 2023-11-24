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
    <>
      <select
        aria-label="Pizza size"
        value={size}
        onChange={e => setSize(e.target.value)}
      >
        <option value="medium">Médio</option>
        <option value="large">Grande</option>
        <option value="extra_large">Gigante</option>
      </select>
      <ul>
        {menu
          .filter(pizza => pizza.size === size)
          .sort((pizza1, pizza2) => pizza1.price - pizza2.price)
          .map(pizza => (
            <MenuItem key={pizza.id} pizza={pizza} />
          ))}
      </ul>
    </>
  );
}
