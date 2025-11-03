import { Clock, Droplet } from "lucide-preact";
import type { FunctionComponent } from "preact";
import { Switch } from "./ui/Switch";
import { Input } from "./ui/Input";
import { useEffect, useState } from "preact/hooks";
import clsx from "clsx";
import { Button } from "./ui/Button";

interface Props {
  title: string;
  color: keyof typeof colors;
  onTempActive: (duration: number) => void;
  onPermanentActive: (on: boolean) => void;
}

const colors = {
  sky: {
    active: "bg-sky-500",
    disabled: "hover:bg-sky-600",
  },
  purple: {
    active: "bg-purple-500",
    disabled: "hover:bg-purple-700",
  },
  green: {
    active: "bg-green-500",
    disabled: "hover:bg-green-700",
  },
  orange: {
    active: "bg-orange-500",
    disabled: "hover:bg-orange-700",
  },
};

export const Control: FunctionComponent<Props> = (props) => {
  const [duration, setDuration] = useState(5);
  const [currentActive, setCurrentActive] = useState(0);
  const [tempActive, setTempActive] = useState(false);
  const [permActive, setPermActive] = useState(false);

  useEffect(() => {
    if (!tempActive) return;

    const intervalId = setInterval(() => {
      setCurrentActive((val) => {
        const newVal = val - 1;

        if (newVal <= 0) {
          clearInterval(intervalId);
          setTempActive(() => false);
          return 0;
        }

        return newVal;
      });
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [tempActive]);

  const handleActivate = () => {
    props.onTempActive(duration);
    setCurrentActive(duration);
    setTempActive(true);
  };

  const handlePermanentActive = (val: boolean) => {
    props.onPermanentActive(val);
    setPermActive(() => val);
  };

  return (
    <div className="bg-gray-800 border-2 border-gray-600 rounded-lg shadow-sm">
      <div className="relative p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="">
              <Droplet className="w-6 h-6 text-gray-50" />
            </div>
            <h3 className="text-xl font-bold text-gray-50">{props.title}</h3>
          </div>
          <Switch
            color={props.color}
            checked={permActive}
            disabled={tempActive}
            onChange={handlePermanentActive}
          />
        </div>

        <div className="flex items-center gap-3 p-4 rounded-lg bg-gray-500/25">
          <Clock className="w-5 h-5 text-gray-50" />
          <Input
            type="number"
            className="w-20 text-center font-semibold"
            value={duration}
            onChange={(e) => setDuration(Number(e.currentTarget.value))}
            disabled={tempActive}
          />
          <span className="text-sm text-gray-50">Segundos</span>
        </div>

        <Button
          onClick={handleActivate}
          disabled={tempActive}
          className={clsx(
            "w-full py-4 text-lg font-bold transition-color duration-300 disabled:cursor-not-allowed text-gray-50",
            tempActive
              ? colors[props.color].active
              : `bg-gray-700 ${colors[props.color].disabled}`
          )}
        >
          {tempActive
            ? `Activo (${currentActive}s) `
            : `Prender (${duration}s)`}
        </Button>
      </div>
    </div>
  );
};
