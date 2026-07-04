"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Pill, StatusBadge } from "@/components/ui/Badge";
import { ProgressRing, ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/cn";
import { getLicitacao, statusLabels } from "@/lib/mock-data";
import { DocumentStatus } from "@/lib/types";

const tabs: { key: DocumentStatus; label: string }[] = [
  { key: "valido", label: "Disponíveis" },
  { key: "vencido", label: "Vencidos" },
  { key: "faltando", label: "Faltando" },
];

export default function LicitacaoDetailPage() {
  const params = useParams<{ id: string }>();
  const lic = getLicitacao(params.id);
  const [tab, setTab] = useState<DocumentStatus>("valido");
  const [confirmados, setConfirmados] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => {
    if (!lic) return { valido: 0, vencido: 0, faltando: 0 };
    return {
      valido: lic.requisitos.filter((r) => r.status === "valido").length,
      vencido: lic.requisitos.filter((r) => r.status === "vencido").length,
      faltando: lic.requisitos.filter((r) => r.status === "faltando").length,
    };
  }, [lic]);

  if (!lic) notFound();

  const filtrados = lic.requisitos.filter((r) => r.status === tab);

  return (
    <div>
      <Link href="/licitacoes" className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-soft hover:text-ink">
        ← Todas as licitações
      </Link>

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-purple-700">
            {lic.numeroEdital} · {lic.modalidade}
          </p>
          <h1 className="text-[26px] font-semibold tracking-tight text-ink">{lic.titulo}</h1>
          <p className="mt-1.5 text-[14px] text-ink-soft">{lic.orgao}</p>
        </div>
        <div className="flex items-center gap-2">
          <Pill tone="purple">{statusLabels[lic.status]}</Pill>
          <Pill tone="neutral">Prazo {lic.prazo}</Pill>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[auto_1fr]">
        <Card padding="lg" className="flex items-center gap-5 lg:w-[280px]">
          <ProgressRing value={lic.percentual} size={80} strokeWidth={7} />
          <div>
            <p className="text-[13px] font-medium text-ink-soft">Requisitos cumpridos</p>
            <p className="mt-1 text-[13px] text-ink-faint">
              {counts.valido} de {lic.requisitos.length} disponíveis
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-4">
          <StatMini label="Disponíveis" value={counts.valido} tone="var(--green)" />
          <StatMini label="Vencidos" value={counts.vencido} tone="var(--red)" />
          <StatMini label="Faltando" value={counts.faltando} tone="var(--ink-faint)" />
        </div>
      </div>

      <div className="mt-8 mb-4 flex gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "rounded-full px-4 py-1.5 text-[13px] font-medium tracking-tight transition-colors",
              tab === t.key ? "bg-ink text-white" : "bg-(--gray-bg) text-ink-soft hover:bg-purple-100 hover:text-purple-900"
            )}
          >
            {t.label} · {counts[t.key]}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtrados.map((r) => (
          <Card key={r.id} padding="lg" className="flex flex-wrap items-center gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[14px] font-medium text-ink">{r.requisito}</p>
                <StatusBadge status={r.status} />
              </div>
              {r.documento ? (
                <p className="mt-1 truncate text-[12.5px] text-ink-faint">
                  {r.documento}
                  {r.validade && r.validade !== "—" && ` · válido até ${r.validade}`}
                </p>
              ) : (
                <p className="mt-1 text-[12.5px] text-ink-faint">Nenhum documento correspondente encontrado no acervo</p>
              )}
              {typeof r.score === "number" && (
                <div className="mt-2.5 flex max-w-[240px] items-center gap-2">
                  <ProgressBar value={r.score} className="h-1" />
                  <span className="shrink-0 text-[11.5px] text-ink-faint">{r.score}% match</span>
                </div>
              )}
            </div>

            {r.status === "faltando" ? (
              <Link href="/acervo">
                <Button size="sm" variant="secondary">Providenciar no acervo</Button>
              </Link>
            ) : confirmados[r.id] ?? r.status === "valido" ? (
              <Button size="sm" variant="ghost" onClick={() => setConfirmados((p) => ({ ...p, [r.id]: false }))}>
                ✓ Confirmado
              </Button>
            ) : (
              <Button size="sm" variant="secondary" onClick={() => setConfirmados((p) => ({ ...p, [r.id]: true }))}>
                Confirmar match
              </Button>
            )}
          </Card>
        ))}

        {filtrados.length === 0 && (
          <div className="rounded-[20px] border border-dashed border-hairline py-14 text-center text-[13.5px] text-ink-faint">
            Nada por aqui nessa categoria.
          </div>
        )}
      </div>
    </div>
  );
}

function StatMini({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <Card padding="md" className="flex flex-col justify-center">
      <p className="text-[24px] font-semibold tracking-tight" style={{ color: tone }}>
        {value}
      </p>
      <p className="mt-0.5 text-[12.5px] text-ink-soft">{label}</p>
    </Card>
  );
}
