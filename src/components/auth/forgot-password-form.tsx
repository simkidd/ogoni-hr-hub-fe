"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useForgotPassword } from "@/hooks/mutations/use-auth";
import { useReady } from "@/hooks/use-ready";
import { STAFF_LOGIN } from "@/lib/roles";

const schema = z.object({ email: z.email("Enter a valid email address.") });

const title = "font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl";
const link = "font-semibold text-forest underline underline-offset-4";

/** Asks for a link to set a new password. It never says whether the email has an account. */
export function ForgotPasswordForm({ staff = false }: { staff?: boolean }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  const ready = useReady();
  const forgot = useForgotPassword();
  const back = (
    <Link href={staff ? STAFF_LOGIN : "/login"} className={link}>
      Back to log in
    </Link>
  );

  if (forgot.isSuccess)
    return (
      <div className="mx-auto grid w-full max-w-md gap-4">
        <h1 className={title}>Check your email</h1>
        <p className="leading-relaxed text-muted">
          If <b className="break-words text-ink">{forgot.variables.email}</b>{" "}
          has an account, a link to set a new password is on its way. It works
          for one hour.
        </p>
        <p className="leading-relaxed text-muted">
          Nothing after a few minutes? Look in your spam folder, and check that
          the address is right.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <button type="button" onClick={() => forgot.reset()} className={link}>
            Try again
          </button>
          {back}
        </div>
      </div>
    );
  return (
    <form
      noValidate
      onSubmit={handleSubmit((v) => forgot.mutate(v))}
      className="mx-auto grid w-full max-w-md gap-4"
    >
      <div className="grid gap-2">
        <h1 className={title}>Forgot your password?</h1>
        <p className="text-muted">
          Enter your account email. We will send you a link to set a new one.
        </p>
      </div>
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Button pending={forgot.isPending} disabled={!ready}>
        Send the link
      </Button>
      <p>{back}</p>
    </form>
  );
}
