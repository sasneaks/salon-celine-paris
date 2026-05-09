import { notFound } from "next/navigation";
import ServiceDetail from "@/components/services/service-detail";
import ServiceComingSoon from "@/components/services/coming-soon";
import { SERVICES } from "@/lib/data";

export const metadata = {
  title: "Onglerie · Bientôt disponible",
  description:
    "Notre pôle onglerie ouvre prochainement au Salon Céline à Bagnolet. Manucures, pédicures, gel, nail art à venir.",
};

export default function OngleriePage() {
  const service = SERVICES.find((s) => s.slug === "onglerie");
  if (!service) notFound();
  return service.comingSoon ? (
    <ServiceComingSoon service={service} />
  ) : (
    <ServiceDetail service={service} />
  );
}
