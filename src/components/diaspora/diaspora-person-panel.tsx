"use client";
import {
  PersonPanel,
  type PersonPanelProps,
} from "@/components/talent/person-panel";

export const DiasporaPersonPanel = (props: PersonPanelProps) => (
  <PersonPanel
    {...props}
    note="Only the first name is shown until they answer your message."
  />
);
