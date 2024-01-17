import React from "react";

type FieldContainerProps = React.PropsWithChildren & {
  className?: string;
};

const defaultStyles = "mb-5 flex flex-col gap-2 sm:flex-row sm:items-center";

export default function FieldContainer({
  className = defaultStyles,
  children,
}: FieldContainerProps) {
  return <div className={className}>{children}</div>;
}
