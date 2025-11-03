import type { Sequence } from "../types/sequence";

export const sequences: Sequence[] = [
  {
    name: "Azulito",
    color: "sky",
    recipe: "Líquido 1: 14s, Líquido 2: 5s, Líquido 3: 6s",
    liquids: [
      { id: 2, name: "Líquido 1", duration: 14 },
      { id: 3, name: "Líquido 2", duration: 5 },
      { id: 0, name: "Líquido 3", duration: 6 },
    ],
  },
  {
    name: "Margarita",
    color: "green",
    recipe: "Líquido 2: 10s, Líquido 3: 15s",
    liquids: [
      { id: 3, name: "Líquido 2", duration: 10 },
      { id: 0, name: "Líquido 3", duration: 15 },
    ],
  },
  {
    name: "Daiquiri",
    color: "red",
    recipe: "Líquido 1: 5s, Líquido 2: 10s, Líquido 3: 5s, Líquido 4: 5s",
    liquids: [
      { id: 2, name: "Líquido 1", duration: 5 },
      { id: 3, name: "Líquido 2", duration: 10 },
      { id: 0, name: "Líquido 3", duration: 5 },
      { id: 1, name: "Líquido 4", duration: 5 },
    ],
  },
  {
    name: "Cuba",
    color: "orange",
    recipe: "Líquido 1: 2s, Líquido 2: 13s, Líquido 3: 7s, Líquido 4: 3s",
    liquids: [
      { id: 2, name: "Líquido 1", duration: 2 },
      { id: 3, name: "Líquido 2", duration: 13 },
      { id: 0, name: "Líquido 3", duration: 7 },
      { id: 1, name: "Líquido 4", duration: 3 },
    ],
  },
];
