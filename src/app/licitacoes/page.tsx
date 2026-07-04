"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { LicitacaoCard } from "@/components/licitacoes/LicitacaoCard";
import { cn } from "@/lib/cn";
import { licitacoes, statusLabels } from "@/lib/mock-data";
import { LicitacaoStatus } from "@/lib/types";

const filtros: (LicitacaoStatus | "todas")[] = [
  "todas",
  "analisando",
  "em_andamento",
  "pronta",
  "enviada",
];

export default function LicitacoesPage() {
  const [filtro, setFiltro] = useState<LicitacaoStatus | "todas">("todas");

  const filtradas = useMemo(
    () => licitacoes.filter((l) => filtro === "todas" || l.status === filtro),
    [filtro]
  );

  return (
    <div>
      <PageHeader
        eyebrow="Licitações"
        title="Todas as licitações"
        subtitle="Acompanhe o percentual de documentação cumprida em cada processo licitatório."
        action={
          <Link href="/licitacoes/nova">
            <Button>+ Nova licitação</Button>
          </Link>
        }
      />

      <div className="mb-6 flex flex-wrap gap-1.5">
        {filtros.map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[12.5px] font-medium tracking-tight transition-colors",
              filtro === f
                ? "bg-ink text-white"
                : "bg-(--gray-bg) text-ink-soft hover:bg-purple-100 hover:text-purple-900"
            )}
          >
            {f === "todas" ? "Todas" : statusLabels[f]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtradas.map((lic) => (
          <LicitacaoCard key={lic.id} lic={lic} />
        ))}
      </div>

      {filtradas.length === 0 && (
        <div className="rounded-[20px] border border-dashed border-hairline py-16 text-center text-[13.5px] text-ink-faint">
          Nenhuma licitação nesse status.
        </div>
      )}
    </div>
  );
}
