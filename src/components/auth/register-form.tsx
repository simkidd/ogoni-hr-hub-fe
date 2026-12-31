'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'nextjs-toploader/app';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { phoneNumber } from '@/components/onboarding/fields';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { PasswordField } from '@/components/ui/password-field';
import { useRegister } from '@/hooks/mutations/use-auth';
import { useReady } from '@/hooks/use-ready';
import { firstStepFor } from '@/lib/roles';
import { accountTypes } from '@/lib/api/auth.api';

const schema = z.object({
  accountType: z.enum(accountTypes),
  fullName: z.string().trim().min(2, 'Enter your full name.'),
  phone: phoneNumber,
  email: z.email('Enter a valid email address.'),
  password: z.string().min(10, 'Use at least 10 characters.'),
  confirmPassword: z.string(),
}).refine((v) => v.password === v.confirmPassword, { path: ['confirmPassword'], message: 'Passwords do not match.' });
type Values = z.infer<typeof schema>;

export function RegisterForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { accountType: 'PROFESSIONAL' } });
  const router = useRouter();
  const ready = useReady();
  const signup = useRegister();
  const busy = signup.isPending || signup.isSuccess; // stays busy until the next page opens
  const submit = handleSubmit(({ confirmPassword: _, ...input }) => signup.mutate(input, {
    onSuccess: () => {
      toast.success('Account created.');
      router.push(firstStepFor(input.accountType));
    },
  }));
  return (
    <form noValidate onSubmit={submit} className="mx-auto grid w-full max-w-lg gap-4">
      <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">Create account</h1>
      <label className="grid gap-1.5 text-sm font-semibold">I am joining as
        <select className="min-h-12 rounded border border-[#aeb7ae] bg-white px-3 text-base font-normal" {...register('accountType')}>
          {accountTypes.map((t) => <option key={t} value={t}>{t[0] + t.slice(1).toLowerCase()}</option>)}
        </select>
      </label>
      <Field label="Full name" autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
      <Field label="Phone number" type="tel" autoComplete="tel" error={errors.phone?.message} {...register('phone')} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <PasswordField label="Password" autoComplete="new-password" error={errors.password?.message} {...register('password')} />
      <PasswordField label="Confirm password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
      <Button pending={busy} disabled={!ready}>{busy ? 'Creating…' : 'Create account'}</Button>
      <p>Already have an account? <Link href="/login" className="font-semibold text-forest underline underline-offset-4">Log in</Link></p>
    </form>
  );
}
