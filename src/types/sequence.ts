export interface Liquid {
  id: number;
  name: string;
  duration: number;
  on?: boolean;
}

export interface Sequence {
  name: string;
  color: "sky" | "green" | "red" | "orange";
  recipe: string;
  liquids: Liquid[];
}
