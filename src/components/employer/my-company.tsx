"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ContactDetails } from "@/components/dashboard/contact-details";
import { card, PageHead, Panel } from "@/components/dashboard/parts";
import { CompanyNotice } from "@/components/dashboard/verification-notice";
import { FactList } from "@/components/site/record-list";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { Field, TextArea } from "@/components/ui/field";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import { useSaveCompany } from "@/hooks/mutations/use-hiring-actions";
import { useCompany } from "@/hooks/queries/use-company";
import { useMyJobs } from "@/hooks/queries/use-hiring";
import { useProfile } from "@/hooks/queries/use-profile";
import { formatDate, joined } from "@/lib/format";
import type { Company } from "@/interfaces/company.interface";

export function MyCompany() {
  const company = useCompany();
  const jobs = useMyJobs();
  const profile = useProfile();
  const [editing, setEditing] = useState(false);
  return (
    <>
      <PageHead
        title="My company"
        intro="What people see with your jobs, and how we reach you."
      />
      <QueryState queries={[company, jobs, profile]}>
        {() => {
          const c = company.data;
          return (
            <>
              {c ? (
                <>
                  <CompanyNotice status={c.verification} />
                  <article className={`${card} p-5`}>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">
                          {c.name}
                          <VerifiedBadge status={c.verification} />
                        </h2>
                        <p className="mt-1 text-muted">
                          {joined(", ", c.industry, c.location)}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        aria-label={`Edit ${c.name}`}
                        onClick={() => setEditing(true)}
                      >
                        Edit
                      </Button>
                    </div>
                    <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
                      <section>
                        <h3 className="font-semibold">About</h3>
                        <p
                          className={`mt-1.5 break-words whitespace-pre-line ${c.description ? "" : "text-muted"}`}
                        >
                          {c.description ??
                            "Say what your company does, so people know who they would work for."}
                        </p>
                      </section>
                      <FactList
                        facts={[
                          [
                            "Open jobs",
                            String(
                              jobs.data!.filter((j) => j.status === "OPEN")
                                .length,
                            ),
                          ],
                          [
                            "People hired",
                            String(
                              jobs.data!.reduce(
                                (n, j) => n + j.applicationsByStatus.HIRED,
                                0,
                              ),
                            ),
                          ],
                          ["Added", formatDate(c.createdAt)],
                        ]}
                      />
                    </div>
                  </article>
                </>
              ) : (
                <AddCompany />
              )}
              <Panel title="Your contact details">
                <ContactDetails profile={profile.data!} />
              </Panel>
            </>
          );
        }}
      </QueryState>
      <CompanyModal
        open={editing}
        company={company.data ?? undefined}
        onClose={() => setEditing(false)}
      />
    </>
  );
}

/** For someone who has not added a company yet. Nothing can be posted before that. */
export function AddCompany() {
  const [open, setOpen] = useState(false);
  return (
    <section className={`${card} grid justify-items-start gap-4 p-5 sm:p-7`}>
      <div>
        <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">
          Add your company first
        </h2>
        <p className="mt-1.5 max-w-prose text-muted">
          People see it with every job. You can post jobs right away, and an
          officer checks the company meanwhile.
        </p>
      </div>
      <Button type="button" onClick={() => setOpen(true)}>
        Add your company
      </Button>
      <CompanyModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

function CompanyModal({
  open,
  company,
  onClose,
}: {
  open: boolean;
  company?: Company;
  onClose: () => void;
}) {
  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={company ? `Edit ${company.name}` : "Add your company"}
      text="People see these details with your jobs."
    >
      <CompanyForm company={company} onClose={onClose} />
    </FormModal>
  );
}

const schema = z.object({
  name: z.string().trim().min(1, "Enter the company name.").max(120),
  industry: z.string().trim().min(1, "Enter the industry.").max(60),
  location: z.string().trim().min(1, "Enter where the company is.").max(120),
  description: z
    .string()
    .trim()
    .max(1000, "Use 1000 characters or less.")
    .transform((s) => s || null),
});

function CompanyForm({
  company,
  onClose,
}: {
  company?: Company;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: company?.name ?? "",
      industry: company?.industry ?? "",
      location: company?.location ?? "",
      description: company?.description ?? "",
    },
  });
  const save = useSaveCompany(!company);
  const renamed =
    company?.verification === "VERIFIED" &&
    watch("name").trim() !== company.name;
  return (
    <ModalForm
      submitLabel={company ? "Save changes" : "Add company"}
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) => save.mutate(v, { onSuccess: onClose }))}
    >
      {renamed && (
        <p className="rounded border border-gold bg-[#fdf6e6] px-4 py-3 text-[15px] sm:col-span-2">
          A new name must be checked by an officer, so your verified badge goes
          away until then.
        </p>
      )}
      <Field
        label="Company name"
        autoComplete="organization"
        error={errors.name?.message}
        {...register("name")}
      />
      <Field
        label="Industry"
        placeholder="Construction"
        error={errors.industry?.message}
        {...register("industry")}
      />
      <Field
        label="Place"
        placeholder="Onne"
        error={errors.location?.message}
        {...register("location")}
      />
      <div className="sm:col-span-2">
        <TextArea
          label="About the company (optional)"
          error={errors.description?.message}
          {...register("description")}
        />
      </div>
    </ModalForm>
  );
}
