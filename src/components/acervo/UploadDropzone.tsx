"use client";

import { useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

const PIPELINE_STEPS = [
  "Extraindo texto do PDF",
  "OCR para páginas escaneadas",
  "Indexando conteúdo textual",
  "Gerando embedding vetorial",
];

interface ProcessingFile {
  id: string;
  nome: string;
  step: number;
}

export function UploadDropzone({
  onIngested,
}: {
  onIngested: (nome: string) => void;
}) {
  const [dragOver, setDragOver] = useState(false);
  const [queue, setQueue] = useState<ProcessingFile[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  function ingest(files: FileList | File[]) {
    Array.from(files).forEach((file, index) => {
      const id = `${Date.now()}-${index}-${file.name}`;
      setQueue((q) => [...q, { id, nome: file.name, step: 0 }]);
      runPipeline(id, file.name);
    });
  }

  function runPipeline(id: string, nome: string) {
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step >= PIPELINE_STEPS.length) {
        clearInterval(interval);
        setQueue((q) => q.filter((f) => f.id !== id));
        onIngested(nome);
        return;
      }
      setQueue((q) => q.map((f) => (f.id === id ? { ...f, step } : f)));
    }, 650);
  }

  return (
    <Card padding="none" className="overflow-hidden">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files.length) ingest(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "m-3 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors duration-200",
          dragOver ? "border-purple-500 bg-purple-50" : "border-hairline hover:border-purple-300 hover:bg-purple-50/40"
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-700 to-purple-900 text-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 16V5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M7.5 9.5 12 5l4.5 4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 16v2.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V16" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="text-[14.5px] font-semibold text-ink">
            Arraste documentos ou clique para enviar
          </p>
          <p className="mt-1 text-[12.5px] text-ink-faint">
            PDF digital ou escaneado · envio em lote · CAT, ART, certidões, atestados e mais
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="application/pdf"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) ingest(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {queue.length > 0 && (
        <div className="divide-y divide-hairline border-t border-hairline">
          {queue.map((f) => (
            <div key={f.id} className="flex items-center gap-4 px-5 py-3.5">
              <div className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-purple-600" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-ink">{f.nome}</p>
                <p className="mt-0.5 text-[12px] text-ink-faint">{PIPELINE_STEPS[f.step]}…</p>
              </div>
              <div className="flex gap-1">
                {PIPELINE_STEPS.map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1 w-5 rounded-full",
                      i <= f.step ? "bg-purple-600" : "bg-(--gray-bg)"
                    )}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
