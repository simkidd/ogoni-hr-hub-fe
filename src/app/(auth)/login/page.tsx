import { LoginForm } from '@/components/auth/login-form';
import { demoLogins } from '@/lib/demo-logins';

export default function LoginPage() {
  return <LoginForm demo={demoLogins(false)} />;
}
