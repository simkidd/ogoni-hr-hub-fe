"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Nothing, PageHead, Tag } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ListFilters } from "@/components/ui/list-filters";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { RowMenu } from "@/components/ui/row-menu";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useCancelInvitation } from "@/hooks/mutations/use-invitation-actions";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useAccounts } from "@/hooks/queries/use-directory";
import { useInvitations } from "@/hooks/queries/use-invitations";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { formatDate } from "@/lib/format";
import { staffLabels } from "@/lib/roles";
import type {
  AccountFilter,
  Invitation,
} from "@/interfaces/directory.interface";
import type { Tone } from "@/components/dashboard/parts";
import {
  AccountStatusModal,
  statusAction,
  type ChangingAccount,
} from "./account-status-modal";
import { InviteStaff } from "./invite-staff";
import { RecordPages } from "./record-pages";
import { SuspendedTag } from "./tags";

export function StaffAccounts() {
  const {
    filter: { tab },
    change,
  } = useUrlFilter<{ tab: "staff" | "invitations" }>(
    { tab: "staff" },
    { tab: oneOf(["invitations"]) },
  );
  const [inviting, setInviting] = useState(false);
  return (
    <>
      <PageHead
        title="Users"
        intro="Staff who can open this dashboard. Members are under People."
      >
        <Button type="button" onClick={() => setInviting(true)}>
          Invite staff
        </Button>
      </PageHead>
      <FilterTabs
        value={tab}
        onChange={(tab) => change({ tab })}
        tabs={[
          { value: "staff", label: "Staff" },
          { value: "invitations", label: "Invitations" },
        ]}
      />
      {tab === "staff" ? <Staff /> : <Invitations />}
      <Drawer
        open={inviting}
        onClose={() => setInviting(false)}
        label="Invite staff"
      >
        <InviteStaff onClose={() => setInviting(false)} />
      </Drawer>
    </>
  );
}

function Staff() {
  const me = useCurrentUser().data?.id;
  const { filter, change, reset, version } = useUrlFilter<AccountFilter>(
    {
      group: "STAFF",
      q: "",
      page: 1,
      limit: 24,
    },
    // This list is for staff only.
    { group: () => false },
  );
  const [changing, setChanging] = useState<ChangingAccount | null>(null);
  const accounts = useAccounts(filter);
  return (
    <>
      <ListFilters
        key={version}
        onReset={reset}
        search={{
          label: "Name, email or phone",
          value: filter.q,
          onSearch: (q) => change({ q }),
        }}
      />
      <RecordPages
        query={accounts}
        columns={["Name", "Role", "Centre", "Email", "Joined", "Account"]}
        empty="Nobody matches."
        onPage={(page) => change({ page })}
        row={(a) => ({
          cells: [
            a.fullName,
            a.roles.flatMap((role) => staffLabels[role] ?? []).join(", "),
            a.centres.map((c) => c.name).join(", "),
            a.email,
            formatDate(a.createdAt),
            a.status === "SUSPENDED" ? (
              <SuspendedTag key="status" />
            ) : (
              <Tag key="status" tone="good">
                {a.id === me ? "You" : "Active"}
              </Tag>
            ),
          ],
          actions: a.id !== me && (
            <RowMenu
              name={a.fullName}
              actions={[
                {
                  label: statusAction(a),
                  danger: a.status === "ACTIVE",
                  onClick: () => setChanging(a),
                },
              ]}
            />
          ),
        })}
      />
      <AccountStatusModal
        account={changing}
        onClose={() => setChanging(null)}
      />
    </>
  );
}

const stateOf = (i: Invitation): [label: string, tone: Tone] =>
  i.acceptedAt
    ? ["Joined", "good"]
    : i.revokedAt
      ? ["Cancelled", "plain"]
      : new Date(i.expiresAt) < new Date()
        ? ["Expired", "plain"]
        : ["Waiting", "now"];

function Invitations() {
  const invitations = useInvitations();
  const cancel = useCancelInvitation();
  const [cancelling, setCancelling] = useState<Invitation | null>(null);
  return (
    <>
      <QueryState queries={[invitations]} skeleton={<TableSkeleton rows={4} />}>
        {() =>
          invitations.data!.length ? (
            <RecordTable
              columns={["Email", "Role", "Centre", "Sent", "Status"]}
              rows={invitations.data!.map((i) => {
                const [label, tone] = stateOf(i);
                return {
                  id: i.id,
                  cells: [
                    i.email,
                    staffLabels[i.role],
                    i.centre?.name,
                    formatDate(i.createdAt),
                    <Tag key="state" tone={tone}>
                      {label}
                    </Tag>,
                  ],
                  actions: label === "Waiting" && (
                    <RowMenu
                      name={i.email}
                      actions={[
                        {
                          label: "Cancel invitation",
                          danger: true,
                          onClick: () => setCancelling(i),
                        },
                      ]}
                    />
                  ),
                };
              })}
            />
          ) : (
            <Nothing>Nobody has been invited yet.</Nothing>
          )
        }
      </QueryState>
      <ConfirmModal
        open={!!cancelling}
        title="Cancel this invitation?"
        text={`The link sent to ${cancelling?.email} stops working.`}
        confirmLabel="Cancel invitation"
        danger
        pending={cancel.isPending}
        onConfirm={() =>
          cancelling &&
          cancel.mutate(cancelling.id, {
            onSuccess: () => {
              toast.success("Invitation cancelled.");
              setCancelling(null);
            },
          })
        }
        onClose={() => setCancelling(null)}
      />
    </>
  );
}
