import { Inter } from "next/font/google";
import "../styles/site.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  title: "Automáticamente - Automatización de procesos con n8n",
  description:
    "Automatiza tus procesos empresariales con n8n. Eliminamos cuellos de botella y optimizamos flujos de trabajo para empresas que buscan eficiencia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
