"use client";
import type { SaveTarget } from "@/interfaces/public-actions.interface";
import { publicActionsApi } from "@/lib/api/public-actions.api";
import { MemberButton } from "./member-button";

export const SaveButton = ({
  target,
  children,
}: {
  target: SaveTarget;
  children: React.ReactNode;
}) => (
  <MemberButton
    variant="outline"
    action={() => publicActionsApi.save(target)}
    message="Saved."
    doneLabel="Saved"
  >
    {children}
  </MemberButton>
);
