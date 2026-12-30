import { SessionGuard } from "@/components/auth/session-guard";
import { FocusShell } from "@/components/layout/focus-shell";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <SessionGuard><FocusShell label="Set up your profile">{children}</FocusShell></SessionGuard>;
}
