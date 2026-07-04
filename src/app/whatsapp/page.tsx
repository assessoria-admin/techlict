"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

const inputClass =
  "w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-[13.5px] text-ink focus:border-purple-400 focus:outline-none";

const CAPACIDADES = [
  {
    id: "alertas",
    titulo: "Alertas de vencimento",
    descricao:
      "Avisa automaticamente no WhatsApp quando um documento do acervo está prestes a vencer.",
    icon: BellIcon,
  },
  {
    id: "status",
    titulo: "Status por mensagem",
    descricao:
      "Pergunte “status da licitação Viaduto Norte” e receba o percentual cumprido, o que falta e o que está vencido.",
    icon: MessageIcon,
  },
  {
    id: "leitura",
    titulo: "Leitura de edital pelo chat",
    descricao:
      "Envie o PDF do edital direto no WhatsApp e o agente já inicia a extração dos requisitos.",
    icon: UploadIcon,
  },
  {
    id: "matching",
    titulo: "Confirmação de matches",
    descricao:
      "Aprove ou ajuste um documento sugerido pelo sistema respondendo à mensagem do agente.",
    icon: CheckIcon,
  },
  {
    id: "prazos",
    titulo: "Lembretes de prazo",
    descricao:
      "Notificações automáticas alguns dias antes do prazo de entrega de cada licitação.",
    icon: ClockIcon,
  },
  {
    id: "resumo",
    titulo: "Resumo periódico",
    descricao:
      "Um resumo do acervo e das licitações ativas, no dia e horário que você escolher.",
    icon: CalendarIcon,
  },
];

export default function WhatsAppPage() {
  const [enviado, setEnviado] = useState(false);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [selecionadas, setSelecionadas] = useState<string[]>(
    CAPACIDADES.map((c) => c.id)
  );

  function toggle(id: string) {
    setSelecionadas((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Novidade"
        title="Agente de WhatsApp"
        subtitle="Converse com o LicitaDoc direto pelo WhatsApp — alertas, status de licitações e leitura de editais sem precisar abrir o sistema."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CAPACIDADES.map((cap) => {
          const Icon = cap.icon;
          return (
            <Card key={cap.id} padding="lg">
              <div className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-purple-50">
                <Icon className="h-5 w-5 text-purple-700" />
              </div>
              <p className="mt-4 text-[14.5px] font-semibold text-ink">{cap.titulo}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                {cap.descricao}
              </p>
            </Card>
          );
        })}
      </div>

      <div className="mt-10">
        {!enviado ? (
          <Card padding="lg" className="mx-auto max-w-2xl">
            <p className="text-[15px] font-semibold text-ink">Solicitar o agente</p>
            <p className="mt-1 text-[13px] text-ink-soft">
              Preencha seus dados e escolha o que o agente deve fazer. Nossa equipe entra em
              contato para configurar o número no seu WhatsApp.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-1.5 text-[13px] font-medium text-ink-soft">Seu nome</p>
                <input
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Maria Silva"
                  className={inputClass}
                />
              </div>
              <div>
                <p className="mb-1.5 text-[13px] font-medium text-ink-soft">WhatsApp</p>
                <input
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  placeholder="(11) 90000-0000"
                  className={inputClass}
                />
              </div>
            </div>

            <p className="mt-6 mb-2 text-[13px] font-medium text-ink-soft">
              O que o agente deve fazer por você?
            </p>
            <div className="divide-y divide-hairline">
              {CAPACIDADES.map((cap) => (
                <label key={cap.id} className="flex cursor-pointer items-center gap-3 py-2.5">
                  <input
                    type="checkbox"
                    checked={selecionadas.includes(cap.id)}
                    onChange={() => toggle(cap.id)}
                    className="h-4 w-4 accent-purple-700"
                  />
                  <span
                    className={cn(
                      "text-[13.5px]",
                      selecionadas.includes(cap.id) ? "text-ink" : "text-ink-faint line-through"
                    )}
                  >
                    {cap.titulo}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <Button
                disabled={!nome || !telefone || selecionadas.length === 0}
                onClick={() => setEnviado(true)}
              >
                Solicitar agente →
              </Button>
            </div>
          </Card>
        ) : (
          <Card padding="lg" className="mx-auto max-w-2xl py-14 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-(--green-bg)">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M5 12.5l4.5 4.5L19 7" stroke="var(--green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-[16px] font-semibold text-ink">Solicitação enviada</p>
            <p className="mx-auto mt-1.5 max-w-sm text-[13.5px] text-ink-soft">
              Nossa equipe vai entrar em contato com {nome} em {telefone} para ativar o agente no seu WhatsApp.
            </p>
            <div className="mx-auto mt-5 flex max-w-md flex-wrap justify-center gap-1.5">
              {selecionadas.map((id) => (
                <Pill key={id} tone="purple">
                  {CAPACIDADES.find((c) => c.id === id)?.titulo}
                </Pill>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

function BellIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M6 10.5a6 6 0 0 1 12 0v4l1.5 2.5h-15L6 14.5v-4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M10 19.5a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function MessageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M4 12c0-4.4 3.8-8 8.5-8s8.5 3.6 8.5 8-3.8 8-8.5 8c-1.1 0-2.2-.2-3.1-.6L5 20.5l1.2-3.8C4.8 15.4 4 13.8 4 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M8.5 11.2h7M8.5 14h4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function UploadIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 15.5V4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 7.5 12 4l4 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 12.3l2.3 2.3 4.7-4.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="4" y="5.5" width="16" height="14" rx="1.6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 9.5h16M8 3.5v3M16 3.5v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
