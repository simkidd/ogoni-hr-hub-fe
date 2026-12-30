import { LoginForm } from "@/components/auth/login-form";
import { demoLogins } from "@/lib/demo-logins";

export default function StaffLoginPage() {
  return <LoginForm staff demo={demoLogins(true)} />;
}
