"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { useLogin } from "@/hooks/mutations/use-auth";
import type { DemoLogins } from "@/lib/demo-logins";

const schema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

/** `staff` uses the separate staff login. Each login refuses the other's accounts. */
export function LoginForm({
  staff = false,
  demo,
}: {
  staff?: boolean;
  demo?: DemoLogins;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  const login = useLogin(staff);
  const busy = login.isPending || login.isSuccess; // stays busy until the next page opens
  // Once signed in, proxy.ts sends a reload of this page to the right place.
  const submit = handleSubmit((v) =>
    login.mutate(v, { onSuccess: () => window.location.reload() }),
  );

  return (
    <form
      noValidate
      onSubmit={submit}
      className="mx-auto grid w-full max-w-md gap-4"
    >
      <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">
        {staff ? "Staff log in" : "Log in"}
      </h1>
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />
      {login.error && (
        <p role="alert" className="text-red-700">
          {login.error.message}
        </p>
      )}
      {login.isSuccess && (
        <p role="status" className="bg-mint p-3">
          You are logged in. Opening your page…
        </p>
      )}
      <Button pending={busy}>
        {busy ? "Logging in…" : "Log in"}
      </Button>
      {!staff && (
        <Link
          href="/register"
          className="font-semibold text-forest underline underline-offset-4"
        >
          Create an account
        </Link>
      )}
      {demo && (
        <fieldset
          className="mt-4 grid gap-2 border-t border-rule pt-4"
          disabled={busy}
        >
          <legend className="pr-3 text-sm font-semibold text-muted">
            Demo logins, only shown in development
          </legend>
          {demo.accounts.map(({ label, email }) => (
            <button
              key={email}
              type="button"
              className="flex flex-wrap justify-between gap-x-4 rounded border border-rule bg-white px-3 py-2 text-left text-sm hover:border-forest"
              onClick={() => {
                setValue("email", email);
                setValue("password", demo.password);
                void submit();
              }}
            >
              <span className="font-semibold">{label}</span>
              <span className="text-muted">{email}</span>
            </button>
          ))}
        </fieldset>
      )}
    </form>
  );
}
