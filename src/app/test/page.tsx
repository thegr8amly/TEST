import type { Metadata } from "next";
import TestApp from "@/components/test/TestApp";

const SHARE_IMAGE = { url: "/opengraph-image.jpg?v=1.1", width: 1200, height: 630, alt: "INTER Placement Test — Descubre tu nivel real de inglés", type: "image/jpeg" };

export const metadata: Metadata = {
  title: "Evaluación",
  description: "Inicia tu INTER Placement Test: Reading, Listening, Writing y Speaking en unos 70 minutos. Necesitas computadora, audífonos y micrófono.",
  // A page-level openGraph replaces the root one entirely, so the card image is repeated here.
  openGraph: { title: "Inicia tu INTER Placement Test", description: "Reading, Listening, Writing y Speaking en unos 70 minutos. Resultado y módulo recomendado al finalizar.", url: "/test", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: "Inicia tu INTER Placement Test", images: [SHARE_IMAGE] },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <TestApp />;
}
