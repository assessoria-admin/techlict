"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

type Stage = "form" | "reading" | "review" | "done";

const READING_STEPS = [
  "Enviando edital para IA (Groq · LLaMA 3.3 70B)",
  "Interpretando modalidade e objeto da licitação",
  "Extraindo lista de requisitos documentais",
  "Organizando requisitos para sua revisão",
];

const inputClass =
  "w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-[13.5px] text-ink focus:border-purple-400 focus:outline-none";

const REQUISITOS_EXTRAIDOS = [
  "CAT — Certidão de Acervo Técnico",
  "ART — Anotação de Responsabilidade Técnica",
  "CND Federal",
  "CND Estadual",
  "CND Municipal",
  "Regularidade do FGTS",
  "Balanço Patrimonial do último exercício",
  "Registro em conselho profissional (CREA/CAU)",
  "Atestado de capacidade técnica em obras similares",
];

export default function NovaLicitacaoPage() {
  const [stage, setStage] = useState<Stage>("form");
  const [readingStep, setReadingStep] = useState(0);
  const [titulo, setTitulo] = useState("");
  const [orgao, setOrgao] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [requisitos, setRequisitos] = useState(
    REQUISITOS_EXTRAIDOS.map((r, i) => ({ id: i, texto: r, confirmado: true }))
  );

  useEffect(() => {
    if (stage !== "reading") return;
    if (readingStep >= READING_STEPS.length - 1) {
      const t = setTimeout(() => setStage("review"), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setReadingStep((s) => s + 1), 750);
    return () => clearTimeout(t);
  }, [stage, readingStep]);

  function startReading() {
    setReadingStep(0);
    setStage("reading");
  }

  function toggleRequisito(id: number) {
    setRequisitos((prev) =>
      prev.map((r) => (r.id === id ? { ...r, confirmado: !r.confirmado } : r))
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="Etapa 2 · Cadastro"
        title="Nova licitação"
        subtitle="Envie o edital e deixe a IA extrair a lista de requisitos documentais para revisão."
      />

      <div className="mb-8 flex items-center gap-2">
        {(["form", "reading", "review", "done"] as Stage[]).map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold",
                stage === s
                  ? "bg-ink text-white"
                  : i < (["form", "reading", "review", "done"] as Stage[]).indexOf(stage)
                  ? "bg-purple-100 text-purple-800"
                  : "bg-(--gray-bg) text-ink-faint"
              )}
            >
              {i + 1}
            </div>
            {i < 3 && <div className="h-px flex-1 bg-hairline" />}
          </div>
        ))}
      </div>

      {stage === "form" && (
        <Card padding="lg">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Título da licitação">
              <input
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Ex.: Construção de Viaduto — Zona Norte"
                className={inputClass}
              />
            </Field>
            <Field label="Órgão / entidade">
              <input
                value={orgao}
                onChange={(e) => setOrgao(e.target.value)}
                placeholder="Ex.: DER — Departamento de Estradas"
                className={inputClass}
              />
            </Field>
            <Field label="Modalidade">
              <select className={inputClass} defaultValue="Concorrência">
                <option>Concorrência</option>
                <option>Pregão Eletrônico</option>
                <option>Tomada de Preços</option>
                <option>Convite</option>
              </select>
            </Field>
            <Field label="Prazo de entrega">
              <input type="date" className={inputClass} />
            </Field>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-[13px] font-medium text-ink-soft">Edital (PDF)</p>
            <label
              className={cn(
                "flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors",
                fileName ? "border-purple-300 bg-purple-50/60" : "border-hairline hover:border-purple-300 hover:bg-purple-50/40"
              )}
            >
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
              />
              {fileName ? (
                <p className="text-[13.5px] font-medium text-purple-800">{fileName} selecionado</p>
              ) : (
                <p className="text-[13.5px] text-ink-faint">Clique para selecionar o PDF do edital</p>
              )}
            </label>
          </div>

          <div className="mt-8 flex justify-end">
            <Button
              disabled={!titulo || !orgao || !fileName}
              onClick={startReading}
            >
              Ler edital com IA →
            </Button>
          </div>
        </Card>
      )}

      {stage === "reading" && (
        <Card padding="lg" className="py-14 text-center">
          <div className="mx-auto mb-6 h-10 w-10 animate-spin rounded-full border-2 border-purple-100 border-t-purple-700" />
          <p className="text-[15px] font-medium text-ink">{READING_STEPS[readingStep]}…</p>
          <p className="mt-1 text-[12.5px] text-ink-faint">{fileName}</p>
        </Card>
      )}

      {stage === "review" && (
        <Card padding="lg">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[14.5px] font-semibold text-ink">
              Requisitos identificados no edital
            </p>
            <Pill tone="purple">{requisitos.filter((r) => r.confirmado).length} confirmados</Pill>
          </div>
          <div className="divide-y divide-hairline">
            {requisitos.map((r) => (
              <label
                key={r.id}
                className="flex cursor-pointer items-center gap-3 py-3"
              >
                <input
                  type="checkbox"
                  checked={r.confirmado}
                  onChange={() => toggleRequisito(r.id)}
                  className="h-4 w-4 accent-purple-700"
                />
                <span className={cn("text-[13.5px]", r.confirmado ? "text-ink" : "text-ink-faint line-through")}>
                  {r.texto}
                </span>
              </label>
            ))}
          </div>
          <div className="mt-8 flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setStage("form")}>
              Voltar
            </Button>
            <Button onClick={() => setStage("done")}>
              Confirmar e iniciar matching →
            </Button>
          </div>
        </Card>
      )}

      {stage === "done" && (
        <Card padding="lg" className="py-14 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-(--green-bg)">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5l4.5 4.5L19 7" stroke="var(--green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="text-[16px] font-semibold text-ink">Licitação cadastrada com sucesso</p>
          <p className="mx-auto mt-1.5 max-w-sm text-[13.5px] text-ink-soft">
            Cruzamos os {requisitos.filter((r) => r.confirmado).length} requisitos confirmados com o seu acervo via busca semântica vetorial.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/licitacoes">
              <Button variant="secondary">Ver todas as licitações</Button>
            </Link>
            <Link href="/licitacoes/lic-3">
              <Button>Ver resultado do matching →</Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-[13px] font-medium text-ink-soft">{label}</p>
      {children}
    </div>
  );
}
