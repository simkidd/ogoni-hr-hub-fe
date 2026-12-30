'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { useLogin } from '@/hooks/mutations/use-auth';

const schema = z.object({ email: z.email('Enter a valid email address.'), password: z.string().min(1, 'Enter your password.') });

/** `staff` uses the separate staff login. Each login refuses the other's accounts. */
export function LoginForm({ staff = false }: { staff?: boolean }) {
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  const login = useLogin(staff);
  // Once signed in, proxy.ts sends a reload of this page to the right place.
  const submit = handleSubmit((v) => login.mutate(v, { onSuccess: () => window.location.reload() }));

  return (
    <form noValidate onSubmit={submit} className="mx-auto grid w-full max-w-md gap-4">
      <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">{staff ? 'Staff log in' : 'Log in'}</h1>
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Field label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register('password')} />
      {login.error && <p role="alert" className="text-red-700">{login.error.message}</p>}
      {login.isSuccess && <p role="status" className="bg-mint p-3">You are logged in. Opening your page…</p>}
      <Button disabled={login.isPending || login.isSuccess}>{login.isPending ? 'Logging in…' : 'Log in'}</Button>
      {!staff && <Link href="/register" className="font-semibold text-forest underline underline-offset-4">Create an account</Link>}
    </form>
  );
}
