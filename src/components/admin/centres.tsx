"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Nothing, PageHead } from "@/components/dashboard/parts";
import { CommunitySelect } from "@/components/onboarding/community-select";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { Field, Select } from "@/components/ui/field";
import { MODAL_TOASTER } from "@/components/ui/toaster";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { TableSkeleton } from "@/components/ui/skeleton";
import {
  useAddOfficer,
  useCreateCentre,
  useRemoveOfficer,
  useUpdateCentre,
} from "@/hooks/mutations/use-centre-actions";
import { useManagedCentres } from "@/hooks/queries/use-centres";
import { useAccounts } from "@/hooks/queries/use-directory";
import { useLocations } from "@/hooks/queries/use-locations";
import { placeOf } from "@/lib/format";
import type { ManagedCentre } from "@/interfaces/directory.interface";
import {
  PanelBody,
  PanelForm,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { centreStates, choices, StateTag } from "./tags";

const NEW = "new";

export function Centres() {
  const centres = useManagedCentres();
  const [open, setOpen] = useState<string | null>(null);
  const close = () => setOpen(null);
  // Read from the list, so the panel shows changes at once.
  const centre = centres.data?.find((c) => c.id === open);
  return (
    <>
      <PageHead
        title="Centres"
        intro="Where people can register in person, and who works there."
      >
        <Button type="button" onClick={() => setOpen(NEW)}>
          Add a centre
        </Button>
      </PageHead>
      <QueryState queries={[centres]} skeleton={<TableSkeleton rows={5} />}>
        {() =>
          centres.data!.length ? (
            <RecordTable
              columns={["Centre", "Place", "Officers", "Registered", "Status"]}
              rows={centres.data!.map((c) => ({
                id: c.id,
                cells: [
                  c.name,
                  placeOf(c),
                  c.officers.map((o) => o.fullName).join(", ") || "No officer",
                  <>
                    {c.registrations}
                    <span className="sm:hidden"> registered</span>
                  </>,
                  <StateTag key="state" look={centreStates[c.status]} />,
                ],
                actions: (
                  <Button
                    type="button"
                    variant="outline"

                    aria-label={`Manage ${c.name}`}
                    onClick={() => setOpen(c.id)}
                  >
                    Manage
                  </Button>
                ),
              }))}
            />
          ) : (
            <Nothing>No centres yet.</Nothing>
          )
        }
      </QueryState>
      <Drawer
        open={!!open}
        onClose={close}
        label={centre?.name ?? "New centre"}
      >
        {open === NEW ? (
          <NewCentre onClose={close} />
        ) : (
          centre && <CentrePanel centre={centre} onClose={close} />
        )}
      </Drawer>
    </>
  );
}

const states = z.enum(["OPEN", "LIMITED", "CLOSED"]);
const editSchema = z.object({
  name: z.string().trim().min(1, "Enter the name.").max(120),
  status: states,
});
const newSchema = editSchema.extend({
  communityId: z.string().min(1, "Choose a community."),
});

const stateOptions = choices(centreStates).map(([value, label]) => (
  <option key={value} value={value}>
    {label}
  </option>
));

function NewCentre({ onClose }: { onClose: () => void }) {
  const locations = useLocations();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(newSchema),
    defaultValues: { name: "", communityId: "", status: "OPEN" as const },
  });
  const save = useCreateCentre();
  return (
    <>
      <PanelHead
        title="Add a centre"
        text="It shows on the public list of centres."
        onClose={onClose}
      />
      <PanelForm
        onSubmit={handleSubmit((v) =>
          save.mutate(v, {
            onSuccess: () => {
              toast.success(`${v.name} is added.`);
              onClose();
            },
          }),
        )}
        buttons={
          <Button pending={save.isPending} disabled={!locations.data}>
            Add centre
          </Button>
        }
      >
        <Field
          label="Name"
          error={errors.name?.message}
          {...register("name")}
        />
        <CommunitySelect
          label="Community"
          error={errors.communityId?.message}
          {...register("communityId")}
        />
        <Select label="Status" {...register("status")}>
          {stateOptions}
        </Select>
      </PanelForm>
    </>
  );
}

function CentrePanel({
  centre,
  onClose,
}: {
  centre: ManagedCentre;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(editSchema),
    defaultValues: { name: centre.name, status: centre.status },
  });
  const save = useUpdateCentre();
  return (
    <>
      <PanelHead title={centre.name} text={placeOf(centre)} onClose={onClose} />
      <PanelBody>
        <Part title="Details">
          <form
            noValidate
            className="grid gap-4"
            onSubmit={handleSubmit((v) =>
              save.mutate(
                { id: centre.id, ...v },
                {
                  onSuccess: () =>
                    toast.success("Centre saved.", {
                      toasterId: MODAL_TOASTER,
                    }),
                },
              ),
            )}
          >
            <Field
              label="Name"
              error={errors.name?.message}
              {...register("name")}
            />
            <Select label="Status" {...register("status")}>
              {stateOptions}
            </Select>
            <Button pending={save.isPending} className="justify-self-start">
              Save
            </Button>
          </form>
        </Part>
        <Part title="Officers">
          <Officers centre={centre} />
        </Part>
      </PanelBody>
    </>
  );
}

function Officers({ centre }: { centre: ManagedCentre }) {
  const [removing, setRemoving] = useState<{
    id: string;
    fullName: string;
  } | null>(null);
  const officers = useAccounts({
    group: "STAFF",
    role: "REGISTRATION_OFFICER",
    q: "",
    page: 1,
    limit: 50,
  });
  const add = useAddOfficer();
  const remove = useRemoveOfficer();
  const free = officers.data?.items.filter(
    (o) => o.status === "ACTIVE" && !centre.officers.some((c) => c.id === o.id),
  );
  const done = (text: string) =>
    toast.success(text, { toasterId: MODAL_TOASTER });
  return (
    <>
      {centre.officers.length ? (
        <ul className="divide-y divide-line">
          {centre.officers.map((officer) => (
            <li
              key={officer.id}
              className="flex min-h-12 items-center justify-between gap-4"
            >
              {officer.fullName}
              <button
                type="button"
                aria-label={`Remove ${officer.fullName}`}
                onClick={() => setRemoving(officer)}
                className={`${textLink} min-h-11 !text-red-800`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">Nobody works here yet.</p>
      )}
      <form
        className="mt-3 flex items-end gap-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const userId = String(new FormData(form).get("officer"));
          add.mutate(
            { centreId: centre.id, userId },
            {
              onSuccess: () => {
                form.reset();
                done("Officer added.");
              },
            },
          );
        }}
      >
        <div className="min-w-0 flex-1">
          <Select label="Add an officer" name="officer" required>
            <option value="">
              {free && !free.length
                ? "No other registration officers"
                : "Choose an officer"}
            </option>
            {free?.map((o) => (
              <option key={o.id} value={o.id}>
                {o.fullName}
              </option>
            ))}
          </Select>
        </div>
        <Button variant="outline" pending={add.isPending}>
          Add
        </Button>
      </form>
      <ConfirmModal
        open={!!removing}
        title={removing ? `Remove ${removing.fullName}?` : ""}
        text={`They can no longer register people at ${centre.name}, or see who is registered there.`}
        confirmLabel="Remove"
        danger
        pending={remove.isPending}
        onConfirm={() =>
          removing &&
          remove.mutate(
            { centreId: centre.id, userId: removing.id },
            {
              onSuccess: () => {
                done(`${removing.fullName} is removed.`);
                setRemoving(null);
              },
            },
          )
        }
        onClose={() => setRemoving(null)}
      />
    </>
  );
}
