"use client";
import { useSaveScholarship } from "@/hooks/mutations/use-manage-opportunities";
import { useManagedScholarships } from "@/hooks/queries/use-scholarships";
import { formatNaira } from "@/lib/format";
import type { ManagedScholarship } from "@/interfaces/opportunity.interface";
import { Opportunities } from "./opportunities";
import { ScholarshipForm } from "./scholarship-form";

const worth = ({ amount }: ManagedScholarship) =>
  amount === null ? "Not set" : formatNaira(amount);

export function ScholarshipList() {
  const save = useSaveScholarship();
  return (
    <Opportunities
      title="Scholarships"
      intro="Money for school and training that members can apply for."
      kind="scholarship"
      path="/admin/scholarships"
      query={useManagedScholarships()}
      nameOf={(s) => s.name}
      from={{ label: "Sponsor", of: (s) => s.sponsor }}
      extra={{ label: "Amount", of: worth }}
      facts={(s) => [
        ["Amount", worth(s)],
        ["Awarded", String(s.applicants.ACCEPTED)],
      ]}
      texts={(s) => [
        ["What it pays for", s.description],
        ["Who can apply", s.eligibility],
      ]}
      form={(scholarship, onClose) => (
        <ScholarshipForm scholarship={scholarship} onClose={onClose} />
      )}
      saving={save.isPending}
      onStatus={({ applicants: _, ...scholarship }, status, onSaved) =>
        save.mutate({ ...scholarship, status }, { onSuccess: onSaved })
      }
    />
  );
}
