import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pontual — O que você precisa, perto de você",
  icons: { icon: "/brand/logo-mark.png" },
  description: "A plataforma local para serviços, vagas e cursos.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
