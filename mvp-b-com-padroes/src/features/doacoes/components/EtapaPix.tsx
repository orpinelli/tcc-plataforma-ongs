import { RodapeEtapa } from "./RodapeEtapa";

export function EtapaPix(props: { valor: number; aoVoltar: () => void; aoConcluir: () => void }) {
  return (
    <div className="mt-6">
      <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-2xl border-2 border-dashed border-borda p-4 text-center text-xs text-suave">
        QR Code indisponível na simulação
      </div>
      <RodapeEtapa aviso="Nenhum código Pix é gerado." {...props} />
    </div>
  );
}
