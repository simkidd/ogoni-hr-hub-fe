"use client";
import { SavedPeople } from "@/components/talent/saved-people";
import { DiasporaPersonPanel } from "./diaspora-person-panel";

export const DiasporaSavedPeople = () => (
  <SavedPeople
    intro="People you may want to help or work with."
    findHref="/dashboard/diaspora/talent"
    Panel={DiasporaPersonPanel}
  />
);
