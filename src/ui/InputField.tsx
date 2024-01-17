import React from "react";

type InputFieldProps = React.ComponentProps<"input"> & {
  id: string;
  name: string;
  label: string;
  labelClassName?: string;
  inputClassName?: string;
};

const defaultLabelStyles = "sm:basis-40";
const defaultInputStyles = "input w-full";

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  function FormField(
    {
      id,
      name,
      label,
      labelClassName = defaultLabelStyles,
      inputClassName = defaultInputStyles,
      children,
      ...props
    },
    inputRef
  ) {
    return (
      <>
        <label htmlFor={id} className={labelClassName}>
          {label}
        </label>

        <div className="grow relative flex items-center">
          <input
            id={id}
            name={name}
            className={inputClassName}
            ref={inputRef}
            {...props}
          />
          {children}
        </div>
      </>
    );
  }
);

export default InputField;
