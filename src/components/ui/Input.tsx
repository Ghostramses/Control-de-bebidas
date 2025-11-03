import clsx from "clsx";
import type { ComponentProps, FunctionComponent } from "preact";

export const Input: FunctionComponent<ComponentProps<"input">> = ({
  className,
  ...otherProps
}) => (
  <input
    className={clsx(
      "flex h-10 w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-base ring-offset-gray-900 placeholder:text-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm text-gray-50",
      className
    )}
    {...otherProps}
  />
);
