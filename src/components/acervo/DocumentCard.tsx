import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Badge";
import { AcervoDocument } from "@/lib/types";
import { cn } from "@/lib/cn";

export function DocumentCard({ doc }: { doc: AcervoDocument }) {
  const vencido = doc.status === "vencido";

  return (
    <Card interactive padding="lg" className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-purple-50">
          <FileIcon className="h-5 w-5 text-purple-700" />
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium",
            vencido ? "bg-(--red-bg) text-(--red)" : "bg-(--green-bg) text-(--green)"
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", vencido ? "bg-(--red)" : "bg-(--green)")} />
          {vencido ? "Vencido" : "Válido"}
        </span>
      </div>

      <p className="mt-4 truncate text-[14px] font-medium text-ink" title={doc.nome}>
        {doc.nome}
      </p>
      <p className="mt-1 truncate text-[12.5px] text-ink-faint">{doc.vinculo}</p>

      <div className="mt-3">
        <Pill tone="purple">{doc.categoria}</Pill>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-[12px] text-ink-soft">
        <span>Emitido {doc.emissao}</span>
        <span>{doc.tamanho}</span>
      </div>
      {doc.validade && (
        <p className={cn("mt-1 text-[12px]", vencido ? "text-(--red)" : "text-ink-faint")}>
          Válido até {doc.validade}
        </p>
      )}
    </Card>
  );
}

function FileIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M6.5 3.5h7l4 4v12a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M13.5 3.5v4h4" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
