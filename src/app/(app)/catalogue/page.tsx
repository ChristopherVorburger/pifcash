import { WineForm } from "@/features/catalog";
import { FormPage } from "@/shared/ui/layout/page-templates";

export default function CataloguePage() {
  return (
    <FormPage
      title="Ajouter un vin"
      context="Domaine d'exemple"
      back={{ href: "/wines", label: "Retour aux vins" }}
    >
      <WineForm />
    </FormPage>
  );
}
