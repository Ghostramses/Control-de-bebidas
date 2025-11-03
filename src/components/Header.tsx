import type { FunctionComponent } from "preact";

export const Header: FunctionComponent = (props) => (
  <h2 className="text-2xl font-bold text-gray-50 mb-8 flex items-center gap-3">
    <div className="h-8 w-1 bg-gradient-to-b from-sky-500 via-blue-600 to-purple-500 rounded-full" />
    {props.children}
  </h2>
);
