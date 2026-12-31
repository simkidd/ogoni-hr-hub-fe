"use client";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { useSetAccountStatus } from "@/hooks/mutations/use-directory-actions";
import type { Account } from "@/interfaces/directory.interface";

export type ChangingAccount = Pick<Account, "id" | "fullName" | "status">;

export const statusAction = ({ status }: ChangingAccount) =>
  status === "ACTIVE" ? "Suspend account" : "Restore account";

/** Asks before an account is suspended or restored. */
export function AccountStatusModal({
  account,
  onClose,
}: {
  account: ChangingAccount | null;
  onClose: () => void;
}) {
  const save = useSetAccountStatus();
  const suspend = account?.status === "ACTIVE";
  return (
    <ConfirmModal
      open={!!account}
      title={
        account ? `${suspend ? "Suspend" : "Restore"} ${account.fullName}?` : ""
      }
      text={
        suspend
          ? "They are signed out at once and cannot log in until the account is restored."
          : "They can log in again with their old password."
      }
      confirmLabel={suspend ? "Suspend" : "Restore"}
      danger={suspend}
      pending={save.isPending}
      onConfirm={() =>
        account &&
        save.mutate(
          { id: account.id, status: suspend ? "SUSPENDED" : "ACTIVE" },
          {
            onSuccess: () => {
              toast.success(
                `${account.fullName} is ${suspend ? "suspended" : "restored"}.`,
              );
              onClose();
            },
          },
        )
      }
      onClose={onClose}
    />
  );
}
