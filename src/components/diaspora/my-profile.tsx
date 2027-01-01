"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { ContactDetails } from "@/components/dashboard/contact-details";
import { MyDocuments } from "@/components/dashboard/my-documents";
import { Box, PageHead, Panel } from "@/components/dashboard/parts";
import { Facts } from "@/components/dashboard/record-parts";
import { DiasporaNotice } from "@/components/dashboard/verification-notice";
import { commaList } from "@/components/onboarding/fields";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { Field, TextArea } from "@/components/ui/field";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import { useSaveDiaspora } from "@/hooks/mutations/use-save-profile";
import { useProfile } from "@/hooks/queries/use-profile";
import { joined } from "@/lib/format";
import type { MyProfile } from "@/interfaces/profile.interface";

export function DiasporaProfile() {
  const profile = useProfile();
  const [editing, setEditing] = useState(false);
  const close = () => setEditing(false);
  const label = profile.data?.diaspora ? "Edit profile" : "Fill in profile";
  return (
    <>
      <PageHead
        title="My profile"
        intro="People you mentor see where you live and what you do."
      >
        <Button
          type="button"
          disabled={!profile.data}
          onClick={() => setEditing(true)}
        >
          {label}
        </Button>
      </PageHead>
      <QueryState queries={[profile]}>
        {() => <Content profile={profile.data!} />}
      </QueryState>
      <FormModal
        open={editing}
        onClose={close}
        title={label}
        text="Mentors are listed with their work and place."
      >
        {profile.data && <ProfileForm profile={profile.data} onClose={close} />}
      </FormModal>
    </>
  );
}

const Content = ({ profile }: { profile: MyProfile }) => {
  const d = profile.diaspora;
  return (
    <>
      <DiasporaNotice profile={profile} />
      <div className="grid items-start gap-4.5 xl:grid-cols-[minmax(0,1fr)_330px]">
        <Box title="About you">
          {d ? (
            <div className="grid gap-4 text-[15px]">
              <p className="font-display text-2xl font-bold tracking-[-0.02em]">
                {profile.fullName}
                <VerifiedBadge status={profile.verification} />
              </p>
              <Facts
                rows={[
                  ["Work", d.profession],
                  ["Organisation", d.organisation],
                  ["Lives in", joined(", ", d.city, d.country)],
                  ["Interested in", d.interests.join(", ")],
                ]}
              />
              {d.bio && (
                <p className="break-words whitespace-pre-line">{d.bio}</p>
              )}
            </div>
          ) : (
            <p className="text-[15px] text-muted">
              Say where you live and what you do. An officer checks it, and then
              people can ask for your advice.
            </p>
          )}
        </Box>
        <MyDocuments />
      </div>
      <Panel title="Your contact details">
        <ContactDetails profile={profile} withCommunity />
      </Panel>
    </>
  );
};

const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use ${max} characters or less.`)
    .transform((s) => s || null);
const schema = z.object({
  country: z
    .string()
    .trim()
    .min(1, "Enter the country you live in.")
    .max(80, "Use 80 characters or less."),
  city: text(80),
  profession: text(80),
  organisation: text(120),
  interests: commaList(10, 40),
  bio: text(1000),
});

function ProfileForm({
  profile: { diaspora: d },
  onClose,
}: {
  profile: MyProfile;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      country: d?.country ?? "",
      city: d?.city ?? "",
      profession: d?.profession ?? "",
      organisation: d?.organisation ?? "",
      interests: d?.interests.join(", ") ?? "",
      bio: d?.bio ?? "",
    },
  });
  const save = useSaveDiaspora();
  return (
    <ModalForm
      submitLabel="Save profile"
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        save.mutate(v, {
          onSuccess: () => {
            toast.success("Profile saved.");
            onClose();
          },
        }),
      )}
    >
      <Field
        label="Country"
        autoComplete="country-name"
        placeholder="United Kingdom"
        error={errors.country?.message}
        {...register("country")}
      />
      <Field
        label="City (optional)"
        placeholder="London"
        error={errors.city?.message}
        {...register("city")}
      />
      <Field
        label="Work (optional)"
        placeholder="Finance director"
        error={errors.profession?.message}
        {...register("profession")}
      />
      <Field
        label="Organisation (optional)"
        autoComplete="organization"
        error={errors.organisation?.message}
        {...register("organisation")}
      />
      <div className="grid gap-4.5 sm:col-span-2">
        <Field
          label="Interested in, separated by commas (optional)"
          placeholder="Mentorship, investment, hiring"
          error={errors.interests?.message}
          {...register("interests")}
        />
        <TextArea
          label="About you (optional)"
          error={errors.bio?.message}
          {...register("bio")}
        />
      </div>
    </ModalForm>
  );
}
