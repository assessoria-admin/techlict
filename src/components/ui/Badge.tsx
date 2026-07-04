import { cn } from "@/lib/cn";
import { DocumentStatus } from "@/lib/types";

const statusStyles: Record<DocumentStatus, string> = {
  valido: "text-(--green) bg-(--green-bg)",
  vencido: "text-(--red) bg-(--red-bg)",
  faltando: "text-ink-soft bg-(--gray-bg)",
};

const statusLabel: Record<DocumentStatus, string> = {
  valido: "Válido",
  vencido: "Vencido",
  faltando: "Faltando",
};

const statusDot: Record<DocumentStatus, string> = {
  valido: "bg-(--green)",
  vencido: "bg-(--red)",
  faltando: "bg-ink-faint",
};

export function StatusBadge({ status }: { status: DocumentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium tracking-tight",
        statusStyles[status]
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", statusDot[status])} />
      {statusLabel[status]}
    </span>
  );
}

export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "purple" | "ink";
  className?: string;
}) {
  const tones = {
    neutral: "bg-(--gray-bg) text-ink-soft",
    purple: "bg-purple-50 text-purple-800",
    ink: "bg-ink text-white",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-medium tracking-tight",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
