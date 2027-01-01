"use client";
import { useAdviceRequests } from "@/hooks/queries/use-mentorship";
import { useProfile } from "@/hooks/queries/use-profile";
import { joined } from "@/lib/format";
import { diasporaMenu } from "./member-menu";
import { MemberShell } from "./member-shell";

/** The diaspora member's menu, with how many people wait for advice. */
export function DiasporaShell({ children }: { children: React.ReactNode }) {
  const requests = useAdviceRequests().data ?? [];
  const me = useProfile().data;
  const place = joined(
    ", ",
    me?.diaspora?.city ?? me?.diaspora?.country,
    me?.community && `from ${me.community}`,
  );
  return (
    <MemberShell
      items={diasporaMenu({
        adviceRequests: requests.filter((r) => r.status === "PENDING").length,
      })}
      caption={place || "Diaspora"}
      installText="Quick access to your mentoring"
    >
      {children}
    </MemberShell>
  );
}
