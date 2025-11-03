import { useState } from "preact/hooks";
import { Control } from "./components/Control";
import { Header } from "./components/Header";
import { Sequence } from "./components/Sequence";
import { sequences } from "./data/sequences";
import type { Liquid } from "./types/sequence";
import toast, { Toaster } from "react-hot-toast";
import { CheckCircle, Hourglass, Play } from "lucide-preact";

export const App = () => {
  const [activeSequence, setActiveSequence] = useState<string>("");

  const handleExecuteSequence = async (name: string, liquids: Liquid[]) => {
    if (activeSequence) return;

    setActiveSequence(name);

    toast(`Secuencia iniciada - Preparando ${name}...`, {
      icon: <Play />,
      duration:
        liquids.reduce((acc, liquid) => acc + liquid.duration, 0) * 1000,
    });

    for (const liquid of liquids) {
      toast(`${liquid.name} funcionará por ${liquid.duration} segundos`, {
        icon: <Hourglass className="animate-spin" />,
        duration: liquid.duration * 1000,
      });
      await fetch(`/control?led=${liquid.id}&time=${liquid.duration}`);
      await new Promise((resolve) =>
        setTimeout(resolve, liquid.duration * 1000)
      );
    }

    toast(`Secuencia completada - ${name} finalizado correctamente`, {
      icon: <CheckCircle className="text-green-500" />,
    });
    setActiveSequence("");
  };

  const handleRunLiquid = async (liquid: Liquid) => {
    if (liquid.duration > 0) {
      await fetch(`/control?led=${liquid.id}&time=${liquid.duration}`);
      toast(`${liquid.name} funcionará por ${liquid.duration} segundos`, {
        icon: <Hourglass className="animate-spin" />,
        duration: liquid.duration * 1000,
      });
      return;
    }

    await fetch(`/control?led=${liquid.id}&state=${liquid.on ? "on" : "off"}`);

    const message = liquid.on
      ? `Sirviendo ${liquid.name} de manera indefinida`
      : `Dejando de servir ${liquid.name}`;

    toast(message, {
      icon: <Hourglass className="animate-spin" />,
      duration: 2000,
    });
  };

  const liquids = [
    {
      id: 2,
      name: "Líquido 1",
      color: "sky",
    },
    {
      id: 3,
      name: "Líquido 2",
      color: "purple",
    },
    {
      id: 0,
      name: "Líquido 3",
      color: "green",
    },
    {
      id: 1,
      name: "Líquido 4",
      color: "orange",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <Toaster
        position="bottom-right"
        toastOptions={{
          className:
            "bg-gray-900 text-gray-50 border border-gray-600 rounded-lg",
        }}
      />
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <div className="inline-block">
            <h1 className="text-6xl mb-4 uppercase font-black text-transparent bg-clip-text  bg-gradient-to-r from-sky-500 via-blue-600 to-purple-500 tracking-tight">
              Control de bebidas
            </h1>
            <div className="h-2 bg-gradient-to-r from-sky-500 via-blue-600 to-purple-500 rounded-full animate-pulse" />
          </div>
          <p className="mt-6 text-lg text-gray-400">
            Sistema profesional de dispensado automático
          </p>
        </header>
        <section className="mb-20">
          <Header>Controles individuales</Header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {liquids.map((liquid) => (
              <Control
                title={liquid.name}
                color={liquid.color as any}
                onPermanentActive={(val) =>
                  handleRunLiquid({ ...liquid, duration: -1, on: val })
                }
                onTempActive={(duration) =>
                  handleRunLiquid({ ...liquid, duration })
                }
              />
            ))}
          </div>
        </section>
        <section>
          <Header>Secuencias Preprogramadas</Header>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sequences.map((sequence) => (
              <Sequence
                key={sequence.name}
                color={sequence.color}
                name={sequence.name}
                recipe={sequence.recipe}
                isActive={activeSequence === sequence.name}
                isDisabled={
                  activeSequence !== "" && activeSequence !== sequence.name
                }
                onExecute={() =>
                  handleExecuteSequence(sequence.name, sequence.liquids)
                }
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
