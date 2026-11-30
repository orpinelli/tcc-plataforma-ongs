import type { ComponentProps } from "react";

export function Rotulo(props: ComponentProps<"label">) {
  return <label className="mb-1 block text-sm font-medium text-gray-700" {...props} />;
}
