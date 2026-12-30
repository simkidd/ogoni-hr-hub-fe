"use client";
import type { ComponentProps } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useMemberAction } from "@/hooks/mutations/use-member-action";

/** A button for signed-in members. It works once, then shows `doneLabel`. */
export function MemberButton({
  action,
  message,
  doneLabel,
  children,
  ...props
}: Omit<ComponentProps<typeof Button>, "onClick"> & {
  action: () => Promise<unknown>;
  message: string;
  doneLabel: string;
}) {
  const { mutate, isPending, isSuccess } = useMemberAction(action);
  return (
    <Button
      type="button"
      className="w-full"
      pending={isPending}
      disabled={isSuccess}
      onClick={() =>
        mutate(undefined, { onSuccess: () => toast.success(message) })
      }
      {...props}
    >
      {isPending ? "One moment…" : isSuccess ? doneLabel : children}
    </Button>
  );
}
