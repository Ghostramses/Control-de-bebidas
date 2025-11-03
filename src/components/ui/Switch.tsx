import clsx from "clsx";
import type { FunctionComponent } from "preact";

interface Props {
  color: keyof typeof colors;
  checked: boolean;
  onChange?: (val: boolean) => void;
  disabled?: boolean;
}

const colors = {
  sky: "bg-sky-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
  orange: "bg-orange-500",
};

export const Switch: FunctionComponent<Props> = (props) => {
  return (
    <div className="flex flex-col gap-4 items-center">
      <button
        className={clsx(
          "relative inline-flex h-6 w-12 items-center rounded-full transition-colors duration-300",
          props.checked ? colors[props.color] : " bg-gray-500"
        )}
        onClick={() => props.onChange?.(!props.checked)}
        disabled={props.disabled}
      >
        <span
          className={clsx(
            "inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-300",
            props.checked ? "translate-x-6" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
};
