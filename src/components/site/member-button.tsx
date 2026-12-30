"use client";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { useMemberAction } from "@/hooks/mutations/use-member-action";

/** A button for signed-in members, with its result underneath. */
export function MemberButton({
  action,
  done,
  children,
  ...props
}: Omit<ComponentProps<typeof Button>, "onClick"> & {
  action: () => Promise<unknown>;
  done: string;
}) {
  const { mutate, isPending, isSuccess, error } = useMemberAction(action);
  return (
    <div className="grid gap-2">
      <Button
        type="button"
        className="w-full"
        pending={isPending}
        disabled={isSuccess}
        onClick={() => mutate()}
        {...props}
      >
        {isPending ? "One moment…" : children}
      </Button>
      <p role="status" className="text-sm text-muted empty:hidden">
        {isSuccess ? done : ""}
      </p>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error.message}
        </p>
      )}
    </div>
  );
}
