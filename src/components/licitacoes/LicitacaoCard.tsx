import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressBar";
import { Pill } from "@/components/ui/Badge";
import { statusLabels } from "@/lib/mock-data";
import { Licitacao } from "@/lib/types";

const statusTone: Record<Licitacao["status"], "purple" | "neutral" | "ink"> = {
  analisando: "neutral",
  em_andamento: "purple",
  pronta: "ink",
  enviada: "neutral",
};

export function LicitacaoCard({ lic }: { lic: Licitacao }) {
  const faltando = lic.requisitos.filter((r) => r.status === "faltando").length;
  const vencidos = lic.requisitos.filter((r) => r.status === "vencido").length;

  return (
    <Link href={`/licitacoes/${lic.id}`}>
      <Card interactive padding="lg" className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold text-ink">{lic.titulo}</p>
            <p className="mt-1 truncate text-[12.5px] text-ink-faint">{lic.orgao}</p>
          </div>
          <ProgressRing value={lic.percentual} size={48} strokeWidth={4} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <Pill tone={statusTone[lic.status]}>{statusLabels[lic.status]}</Pill>
          <Pill tone="neutral">{lic.modalidade}</Pill>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-hairline pt-3 text-[12px] text-ink-faint">
          <span>{lic.numeroEdital}</span>
          <span>Prazo {lic.prazo}</span>
        </div>

        {(faltando > 0 || vencidos > 0) && (
          <p className="mt-2 text-[12px] font-medium text-(--amber)">
            {faltando > 0 && `${faltando} faltando`}
            {faltando > 0 && vencidos > 0 && " · "}
            {vencidos > 0 && `${vencidos} vencido${vencidos > 1 ? "s" : ""}`}
          </p>
        )}
      </Card>
    </Link>
  );
}
