const niveis = {
  1: "text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta",
  2: "text-[clamp(22px,1.8vw,30px)] font-medium tracking-tight text-tinta",
  3: "font-semibold text-tinta",
};

export function Titulo({ nivel = 1, children, className = "" }: { nivel?: 1 | 2 | 3; children: React.ReactNode; className?: string }) {
  const Tag = `h${nivel}` as const;
  return <Tag className={`${niveis[nivel]} ${className}`}>{children}</Tag>;
}
