import clsx from "clsx";
import { Martini } from "lucide-preact";
import type { FunctionComponent } from "preact";

interface Props {
  name: string;
  recipe: string;
  color: keyof typeof colorConfig;
  onExecute: () => void;
  isActive: boolean;
  isDisabled: boolean;
}

const colorConfig = {
  sky: {
    gradient: "from-sky-500 to-sky-500/70",
    border: "border-sky-500",
    shadow: "shadow-sky-500/50",
  },
  green: {
    gradient: "from-green-500 to-green-500/70",
    border: "border-green-500",
    shadow: "shadow-green-500/50",
  },
  red: {
    gradient: "from-red-500 to-red-500/70",
    border: "border-red-500",
    shadow: "shadow-red-500/50",
  },
  orange: {
    gradient: "from-orange-500 to-orange-500/70",
    border: "border-orange-500",
    shadow: "shadow-orange-500/50",
  },
};

export const Sequence: FunctionComponent<Props> = (props) => {
  return (
    <button
      onClick={props.onExecute}
      disabled={props.isDisabled}
      className={clsx(
        "group relative w-full text-left transition-all duration-300",
        props.isDisabled && !props.isActive
          ? "opacity-40 cursor-not-allowed"
          : "cursor-pointer"
      )}
    >
      <div
        className={clsx(
          "absolute -inset-1 bg-gradient-to-r rounded-2xl blur transition-all duration-300",
          colorConfig[props.color].gradient,
          props.isActive
            ? "opacity-100 animate-pulse"
            : props.isDisabled
            ? "opacity-0"
            : "opacity-25 group-hover:opacity-75"
        )}
      />
      <div
        className={clsx(
          "relative bg-gray-800 border-2 border-gray-600 rounded-2xl p-6 transition-all duration-300",
          props.isActive
            ? `bg-gradient-to-br ${colorConfig[props.color].gradient} ${
                colorConfig[props.color].border
              }`
            : props.isDisabled
            ? "border-gray-600/30"
            : `border-gray-600/50 group-hover:scale-[1.01] ${
                colorConfig[props.color].border
              }`
        )}
      >
        <div className="flex items-start gap-4">
          <div
            className={clsx(
              "p-3 rounded-xl transition-all duration-300",
              props.isActive
                ? "bg-gray-900/20 scale-110"
                : `bg-gradient-to-br shadow-lg group-hover:scale-110 ${
                    colorConfig[props.color].gradient
                  } ${colorConfig[props.color].shadow}`
            )}
          >
            <Martini
              className={clsx(
                "w-6 h-6 transition-all duration-300 text-gray-900",
                props.isActive && "animate-spin"
              )}
            />
          </div>
          <div className="flex-1">
            <h3
              className={clsx(
                "text-2xl font-bold mb-2 transition-colors duration-300",
                props.isActive ? "text-gray-900" : "text-gray-50"
              )}
            >
              {props.name}
            </h3>
            <p
              className={clsx(
                "text-sm transition-colors duration-300",
                props.isActive ? "text-gray-900/80" : "text-gray-400"
              )}
            >
              {props.recipe}
            </p>
          </div>
        </div>
        {!props.isActive && !props.isDisabled && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900/0 group-hover:bg-gray-900/10 rounded-2xl transition-all duration-300 opacity-0 group-hover:opacity-100">
            <span
              className={clsx(
                "text-lg font-bold text-bg-gray-900 bg-gradient-to-r px-6 py-3 rounded-lg shadow-lg",
                colorConfig[props.color].gradient
              )}
            >
              Click para ejecutar
            </span>
          </div>
        )}
        {props.isActive && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl pointer-events-none">
            <span className="text-lg font-bold text-gray-900 bg-gray-900/20 px-6 py-3 rounded-lg backdrop-blur sm">
              EJECUTANDO...
            </span>
          </div>
        )}
      </div>
    </button>
  );
};
