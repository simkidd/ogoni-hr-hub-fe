"use client";
import { SavedPeople as SharedList } from "@/components/talent/saved-people";
import { PersonPanel } from "./person-panel";

export const SavedPeople = () => (
  <SharedList
    intro="People you may want to hire later."
    findHref="/employer/talent"
    Panel={PersonPanel}
  />
);
