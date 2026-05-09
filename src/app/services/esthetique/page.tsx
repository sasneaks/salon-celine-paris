import { notFound } from "next/navigation";
import ServiceDetail from "@/components/services/service-detail";
import { SERVICES } from "@/lib/data";

export const metadata = {
  title: "Esthétique · Soins du visage et du corps",
  description:
    "Soins du visage, épilations, modelages, maquillage : retrouvez l'expertise de nos esthéticiennes au Salon Céline à Bagnolet.",
};

export default function EsthetiquePage() {
  const service = SERVICES.find((s) => s.slug === "esthetique");
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
