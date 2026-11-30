const niveis = {
  1: "text-2xl font-bold text-gray-900",
  2: "text-xl font-semibold text-gray-900",
  3: "font-semibold text-gray-900",
};

export function Titulo({ nivel = 1, children, className = "" }: { nivel?: 1 | 2 | 3; children: React.ReactNode; className?: string }) {
  const Tag = `h${nivel}` as const;
  return <Tag className={`${niveis[nivel]} ${className}`}>{children}</Tag>;
}
