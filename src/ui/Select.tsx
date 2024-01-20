import React from "react";

type SelectProps = React.ComponentProps<"select"> & {
  name: string;
  label: string;
};

export default function Select({ name, label, children }: SelectProps) {
  return (
    <>
      <label htmlFor={name} className="sm:basis-40">
        {label}
      </label>
      <select name={name} id={name} className="input grow px-2">
        {children}
      </select>
    </>
  );
}
