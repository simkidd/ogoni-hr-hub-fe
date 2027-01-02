"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "nextjs-toploader/app";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { useResetPassword } from "@/hooks/mutations/use-auth";
import { useReady } from "@/hooks/use-ready";
import { STAFF_FORGOT, STAFF_LOGIN } from "@/lib/roles";

const schema = z
  .object({
    password: z.string().min(10, "Use at least 10 characters.").max(128),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

const title = "font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl";

/** Where the link in the email leads. */
export function ResetPasswordForm({
  token,
  staff = false,
}: {
  token: string;
  staff?: boolean;
}) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirmPassword: "" },
  });
  const ready = useReady();
  const reset = useResetPassword();
  const newLink = (
    <Link
      href={staff ? STAFF_FORGOT : "/forgot-password"}
      className="font-semibold text-forest underline underline-offset-4"
    >
      Get a new link
    </Link>
  );

  if (!token)
    return (
      <div className="mx-auto grid w-full max-w-md gap-4">
        <h1 className={title}>This link is not complete</h1>
        <p className="text-muted">
          Copy the whole link from your email, or ask for a new one.
        </p>
        <p>{newLink}</p>
      </div>
    );
  return (
    <form
      noValidate
      className="mx-auto grid w-full max-w-md gap-4"
      onSubmit={handleSubmit(({ password }) =>
        reset.mutate(
          { token, password },
          {
            onSuccess: () => {
              toast.success("Your new password is set. Log in with it.");
              router.replace(staff ? STAFF_LOGIN : "/login");
            },
          },
        ),
      )}
    >
      <div className="grid gap-2">
        <h1 className={title}>Set a new password</h1>
        <p className="text-muted">
          You will be logged out everywhere, then log in with the new one.
        </p>
      </div>
      <PasswordField
        label="New password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <PasswordField
        label="Confirm password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      <Button pending={reset.isPending || reset.isSuccess} disabled={!ready}>
        Save password
      </Button>
      <p className="text-muted">Link not working? {newLink}</p>
    </form>
  );
}
