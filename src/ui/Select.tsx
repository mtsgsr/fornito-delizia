import React from "react";

type SelectProps = React.ComponentProps<"select"> & {
  name: string;
  label: string;
};

export default function Select({ name, label, children }: SelectProps) {
  return (
    <>
      <label htmlFor={name} className="sm:basis-40">
        <span className="capitalize">{label}</span>
      </label>
      <select name={name} id={name} className="input grow px-2">
        {children}
      </select>
    </>
  );
}
