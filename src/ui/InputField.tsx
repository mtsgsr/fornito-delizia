import React from "react";

type InputFieldProps = React.ComponentProps<"input"> & {
  id: string;
  name?: string;
  label: string;
  labelClassName?: string;
  inputClassName?: string;
};

const defaultLabelStyles = "sm:basis-40";
const defaultInputStyles = "input w-full";

export default function InputField({
  id,
  name,
  label,
  labelClassName = defaultLabelStyles,
  inputClassName = defaultInputStyles,
  children,
  ...props
}: InputFieldProps) {
  return (
    <>
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>

      <div className="grow relative flex items-center">
        <input id={id} name={name} className={inputClassName} {...props} />
        {children}
      </div>
    </>
  );
}
