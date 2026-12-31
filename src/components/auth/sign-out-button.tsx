"use client";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { useLogout } from "@/hooks/mutations/use-auth";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { loginFor } from "@/lib/roles";

/** Asks first, then signs out. `icon` is for the dark dashboard menu. */
export function SignOutButton({ icon = false }: { icon?: boolean }) {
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
        {...(icon
          ? {
              "aria-label": "Sign out",
              title: "Sign out",
              className:
                "grid size-10 shrink-0 place-items-center rounded text-white/75 hover:bg-white/10 hover:text-white",
            }
          : {
              className: "text-sm font-semibold underline underline-offset-4",
            })}
      >
        {icon ? (
          <LogOut aria-hidden className="size-5" strokeWidth={1.75} />
        ) : (
          "Sign out"
        )}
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
