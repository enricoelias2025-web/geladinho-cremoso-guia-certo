import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import logo from "@/assets/logo.png.asset.json";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border py-5">
        <Link to="/" className="mx-auto block w-fit">
          <img src={logo.url} alt="Guia Certo" width={180} height={37} className="h-9 w-auto" />
        </Link>
      </header>
      <main className="mx-auto max-w-2xl space-y-4 px-5 py-12">
        <h1 className="text-3xl">{title}</h1>
        {children}
        <p className="pt-6"><Link to="/" className="font-semibold text-petroleo underline">Voltar para a página inicial</Link></p>
      </main>
    </div>
  );
}
