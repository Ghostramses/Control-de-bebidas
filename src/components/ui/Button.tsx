import clsx from "clsx";
import type { ComponentProps, FunctionComponent } from "preact";

export const Button: FunctionComponent<ComponentProps<"button">> = ({
  className,
  ...otherProps
}) => (
  <button
    className={clsx(
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-gray-900",
      className
    )}
    {...otherProps}
  />
);
