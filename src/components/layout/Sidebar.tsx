"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const nav: {
  href: string;
  label: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
  badge?: string;
}[] = [
  { href: "/", label: "Visão Geral", icon: HomeIcon },
  { href: "/licitacoes", label: "Licitações", icon: FolderIcon },
  { href: "/acervo", label: "Acervo", icon: ArchiveIcon },
  { href: "/whatsapp", label: "Agente WhatsApp", icon: ChatIcon, badge: "Novo" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-[248px] shrink-0 flex-col border-r border-hairline bg-surface/70 backdrop-blur-xl md:flex">
      <div className="flex items-center gap-2.5 px-6 pt-7 pb-8">
        <div className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-gradient-to-br from-purple-700 to-purple-900 text-white shadow-[var(--shadow-pop)]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M9 12.5l2 2 4-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="leading-tight">
          <p className="text-[15px] font-semibold text-ink">LicitaDoc</p>
          <p className="text-[11px] text-ink-faint">Documentação inteligente</p>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5 px-3">
        {nav.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-[13.5px] font-medium tracking-tight transition-colors duration-150",
                active
                  ? "bg-ink text-white"
                  : "text-ink-soft hover:bg-(--gray-bg) hover:text-ink"
              )}
            >
              <Icon className={cn("h-[18px] w-[18px]", active ? "opacity-100" : "opacity-60 group-hover:opacity-90")} />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                    active ? "bg-white/15 text-white" : "bg-purple-100 text-purple-800"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-4">
        <div className="rounded-[16px] bg-gradient-to-br from-purple-900 to-purple-950 p-4 text-white shadow-[var(--shadow-pop)]">
          <p className="text-[13px] font-semibold">Acervo saudável</p>
          <p className="mt-1 text-[12px] leading-snug text-white/70">
            8 de 10 documentos válidos. Renove o que está vencido antes do próximo edital.
          </p>
        </div>
      </div>
    </aside>
  );
}

function HomeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M4 11.5 12 4l8 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FolderIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M4 6.5A1.5 1.5 0 0 1 5.5 5h4.19a1.5 1.5 0 0 1 1.06.44L12 6.7h6.5A1.5 1.5 0 0 1 20 8.2v9.3A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5v-11Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArchiveIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3.5" y="4.5" width="17" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 9.5v8.2a1.3 1.3 0 0 0 1.3 1.3h11.4a1.3 1.3 0 0 0 1.3-1.3V9.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 13h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ChatIcon(props: React.SVGProps<SVGSVGElement>) {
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
