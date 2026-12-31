"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "nextjs-toploader/app";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { phoneNumber } from "@/components/onboarding/fields";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { useAcceptInvitation } from "@/hooks/mutations/use-invitation-actions";
import { useReady } from "@/hooks/use-ready";
import { STAFF_LOGIN } from "@/lib/roles";

const schema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name.").max(120),
    phone: phoneNumber,
    password: z.string().min(10, "Use at least 10 characters.").max(128),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

const title = "font-display text-3xl font-bold tracking-[-0.03em]";

/** Where the link in a staff invitation leads. */
export function JoinForm({ token }: { token: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });
  const ready = useReady();
  const join = useAcceptInvitation();
  if (!token)
    return (
      <div className="grid gap-3">
        <h1 className={title}>This link is not complete</h1>
        <p className="text-muted">
          Copy the whole link from your message, or ask an administrator for a
          new one.
        </p>
      </div>
    );
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={handleSubmit(({ confirmPassword: _, ...v }) =>
        join.mutate(
          { token, ...v },
          {
            onSuccess: () => {
              toast.success("Your account is ready. Log in to start.");
              router.replace(STAFF_LOGIN);
            },
          },
        ),
      )}
    >
      <h1 className={title}>Create your staff account</h1>
      <Field
        label="Full name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...register("fullName")}
      />
      <Field
        label="Phone"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <PasswordField
        label="Password"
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
      <Button
        pending={join.isPending || join.isSuccess}
        disabled={!ready}
      >
        Create account
      </Button>
    </form>
  );
}
