"use client";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { useLogout } from "@/hooks/mutations/use-auth";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { loginFor } from "@/lib/roles";

const looks = {
  link: "text-sm font-semibold underline underline-offset-4",
  /** The side menu. */
  icon: "grid size-10 shrink-0 place-items-center rounded opacity-75 hover:bg-current/10 hover:opacity-100",
  /** A line in a menu, styled with `className`. */
  row: "",
};

/** Asks first, then signs out. */
export function SignOutButton({
  look = "link",
  className = looks[look],
}: {
  look?: keyof typeof looks;
  className?: string;
}) {
  const iconOnly = look === "icon";
  const { data: user } = useCurrentUser();
  const [asking, setAsking] = useState(false);
  const signOut = useLogout();
  // A full page load clears every cached record from memory.
  const leave = () => {
    toast.success("You are signed out.");
    window.location.assign(loginFor(user?.roles ?? []));
  };
  return (
    <>
      <button
        type="button"
        onClick={() => setAsking(true)}
        title={iconOnly ? "Sign out" : undefined}
        className={className}
      >
        {look !== "link" && (
          <LogOut aria-hidden className="size-5" strokeWidth={1.75} />
        )}
        <span className={iconOnly ? "sr-only" : ""}>Sign out</span>
      </button>
      <ConfirmModal
        open={asking}
        title="Sign out?"
        text="You will need your password to come back in."
        confirmLabel="Yes, sign out"
        pending={signOut.isPending || signOut.isSuccess}
        onConfirm={() => signOut.mutate(undefined, { onSuccess: leave })}
        onClose={() => setAsking(false)}
      />
    </>
  );
}
