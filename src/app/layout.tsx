import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "LicitaDoc — Documentação inteligente para licitações",
  description:
    "Leia editais, cruze com seu acervo e saiba exatamente o que falta em segundos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full bg-paper text-ink">
        <div className="mx-auto flex min-h-screen max-w-[1440px]">
          <Sidebar />
          <main className="min-w-0 flex-1 px-6 py-8 md:px-10 lg:px-12">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
