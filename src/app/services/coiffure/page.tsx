import { notFound } from "next/navigation";
import ServiceDetail from "@/components/services/service-detail";
import { SERVICES } from "@/lib/data";

export const metadata = {
  title: "Coiffure · Coupe, Couleur, Lissages",
  description:
    "Coiffure premium à Bagnolet : coupes contemporaines, balayages, colorations sur-mesure, lissages brésilien et japonais, soins Kérastase.",
};

export default function CoiffurePage() {
  const service = SERVICES.find((s) => s.slug === "coiffure");
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
