"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { UploadDropzone } from "@/components/acervo/UploadDropzone";
import { DocumentCard } from "@/components/acervo/DocumentCard";
import { cn } from "@/lib/cn";
import { acervo as initialAcervo } from "@/lib/mock-data";
import { AcervoDocument, DocumentCategory } from "@/lib/types";

const categorias: (DocumentCategory | "Todos")[] = [
  "Todos",
  "CAT",
  "ART",
  "CND Federal",
  "CND Estadual",
  "CND Municipal",
  "FGTS",
  "Balanço Patrimonial",
  "Alvará",
  "Registro Conselho",
  "Atestado Técnico",
  "Outros",
];

export default function AcervoPage() {
  const [documentos, setDocumentos] = useState<AcervoDocument[]>(initialAcervo);
  const [categoria, setCategoria] = useState<DocumentCategory | "Todos">("Todos");
  const [busca, setBusca] = useState("");

  function handleIngested(nome: string) {
    const novo: AcervoDocument = {
      id: `doc-${Date.now()}`,
      nome,
      categoria: "Outros",
      emissao: new Date().toLocaleDateString("pt-BR"),
      validade: null,
      vinculo: "Corporativo",
      status: "valido",
      tamanho: "—",
    };
    setDocumentos((prev) => [novo, ...prev]);
  }

  const filtrados = useMemo(() => {
    return documentos.filter((doc) => {
      const matchCategoria = categoria === "Todos" || doc.categoria === categoria;
      const matchBusca =
        busca.trim() === "" ||
        doc.nome.toLowerCase().includes(busca.toLowerCase()) ||
        doc.vinculo.toLowerCase().includes(busca.toLowerCase());
      return matchCategoria && matchBusca;
    });
  }, [documentos, categoria, busca]);

  const vencidos = documentos.filter((d) => d.status === "vencido").length;

  return (
    <div>
      <PageHeader
        eyebrow="Etapa 1 · Ingestão"
        title="Acervo de documentos"
        subtitle="Todo o seu histórico de certidões, laudos e registros — extraído, indexado e pronto para ser cruzado com qualquer edital."
      />

      <UploadDropzone onIngested={handleIngested} />

      <div className="mt-8 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {categorias.map((c) => (
            <button
              key={c}
              onClick={() => setCategoria(c)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12.5px] font-medium tracking-tight transition-colors",
                categoria === c
                  ? "bg-ink text-white"
                  : "bg-(--gray-bg) text-ink-soft hover:bg-purple-100 hover:text-purple-900"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome ou vínculo…"
          className="w-full max-w-[260px] rounded-full border border-hairline bg-surface px-4 py-2 text-[13px] text-ink placeholder:text-ink-faint focus:border-purple-400 focus:outline-none"
        />
      </div>

      <p className="mb-4 text-[12.5px] text-ink-faint">
        {filtrados.length} documento{filtrados.length !== 1 && "s"} · {vencidos} vencido{vencidos !== 1 && "s"}
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtrados.map((doc) => (
          <DocumentCard key={doc.id} doc={doc} />
        ))}
      </div>

      {filtrados.length === 0 && (
        <div className="rounded-[20px] border border-dashed border-hairline py-16 text-center text-[13.5px] text-ink-faint">
          Nenhum documento encontrado com esses filtros.
        </div>
      )}
    </div>
  );
}
