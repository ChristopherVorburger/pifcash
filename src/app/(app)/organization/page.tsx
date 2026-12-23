import { FormField, FormShell } from "@/shared/ui/blocks/form-shell";
import { Input } from "@/shared/ui/input";
import { FormPage } from "@/shared/ui/layout/page-templates";

export default function OrganizationPage() {
  return (
    <FormPage title="Infos du domaine" context="Domaine d'exemple">
      <FormShell
        status="idle"
        submitLabel="Enregistrer"
        submittingLabel="Enregistrement…"
        savedMessage="Informations enregistrées."
      >
        <FormField id="name" label="Raison sociale">
          {(control) => <Input {...control} name="name" />}
        </FormField>
        <FormField
          id="email"
          label="E-mail de contact"
          hint="Affiché sur les e-mails envoyés aux clients."
        >
          {(control) => <Input {...control} name="email" type="email" />}
        </FormField>
      </FormShell>
    </FormPage>
  );
}
