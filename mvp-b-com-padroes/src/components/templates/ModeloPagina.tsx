import { Titulo } from "../atoms";

type Props = { titulo: React.ReactNode; subtitulo?: React.ReactNode; extra?: React.ReactNode; children: React.ReactNode; estreito?: boolean };

/** Estrutura padrão das páginas: título, subtítulo e conteúdo. */
export function ModeloPagina({ titulo, subtitulo, extra, children, estreito }: Props) {
  return (
    <div className={estreito ? "max-w-2xl" : ""}>
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <Titulo>{titulo}</Titulo>
          {extra}
        </div>
        {subtitulo && <div className="mt-1 text-sm text-apoio">{subtitulo}</div>}
      </div>
      {children}
    </div>
  );
}

/** Área de conteúdo abaixo do cabeçalho flutuante. */
export function ModeloConteudo({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-6 pt-32 pb-20 ${className}`}>{children}</div>;
}

/** Layout em duas colunas: formulário à esquerda, lista à direita. */
export function ModeloGestao({ formulario, lista }: { formulario: React.ReactNode; lista: React.ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">{formulario}</div>
      <div className="lg:col-span-2">{lista}</div>
    </div>
  );
}
