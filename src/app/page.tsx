import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { LicitacaoCard } from "@/components/licitacoes/LicitacaoCard";
import { acervo, licitacoes } from "@/lib/mock-data";

export default function Home() {
  const ativas = licitacoes.filter((l) => l.status !== "enviada");
  const vencidos = acervo.filter((d) => d.status === "vencido");
  const mediaAproveitamento = Math.round(
    licitacoes.reduce((acc, l) => acc + l.percentual, 0) / licitacoes.length
  );

  const stats = [
    { label: "Licitações ativas", value: ativas.length, hint: "em análise ou andamento" },
    { label: "Documentos no acervo", value: acervo.length, hint: `${acervo.length - vencidos.length} válidos` },
    { label: "Alertas de vencimento", value: vencidos.length, hint: "precisam de renovação" },
    { label: "Aproveitamento médio", value: `${mediaAproveitamento}%`, hint: "requisitos já cumpridos" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Visão geral"
        title="Bom te ver de novo."
        subtitle="Aqui está o retrato do seu acervo e das licitações em andamento agora."
        action={
          <Link href="/licitacoes/nova">
            <Button>+ Nova licitação</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} padding="lg">
            <p className="text-[13px] font-medium text-ink-soft">{s.label}</p>
            <p className="mt-3 text-[32px] font-semibold tracking-tight text-ink">
              {s.value}
            </p>
            <p className="mt-1 text-[12.5px] text-ink-faint">{s.hint}</p>
          </Card>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[17px] font-semibold tracking-tight text-ink">
              Licitações em andamento
            </h2>
            <Link href="/licitacoes" className="text-[13.5px] font-medium text-purple-700 hover:text-purple-900">
              Ver todas →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ativas.map((lic) => (
              <LicitacaoCard key={lic.id} lic={lic} />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[17px] font-semibold tracking-tight text-ink">
              Documentos vencidos
            </h2>
            <Link href="/acervo" className="text-[13.5px] font-medium text-purple-700 hover:text-purple-900">
              Ver acervo →
            </Link>
          </div>
          <Card padding="none" className="divide-y divide-hairline overflow-hidden">
            {vencidos.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium text-ink">{doc.categoria}</p>
                  <p className="truncate text-[12px] text-ink-faint">{doc.nome}</p>
                </div>
                <span className="shrink-0 text-[12px] font-medium text-(--red)">
                  {doc.validade}
                </span>
              </div>
            ))}
            {vencidos.length === 0 && (
              <p className="px-5 py-6 text-[13px] text-ink-soft">Nenhum documento vencido. 🎉</p>
            )}
          </Card>

          <Card padding="lg" className="mt-4">
            <p className="text-[13.5px] font-semibold text-ink">Saúde do acervo</p>
            <div className="mt-4 space-y-3">
              {[
                { label: "Válidos", value: acervo.length - vencidos.length, total: acervo.length },
                { label: "Vencidos", value: vencidos.length, total: acervo.length },
              ].map((row) => (
                <div key={row.label}>
                  <div className="mb-1.5 flex justify-between text-[12.5px] text-ink-soft">
                    <span>{row.label}</span>
                    <span>{row.value}/{row.total}</span>
                  </div>
                  <ProgressBar value={(row.value / row.total) * 100} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
