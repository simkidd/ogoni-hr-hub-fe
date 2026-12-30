"use client";
import { publicActionsApi } from "@/lib/api/public-actions.api";
import { MemberButton } from "./member-button";

export const ApplyButton = ({ jobId }: { jobId: string }) => (
  <MemberButton
    action={() => publicActionsApi.applyForJob(jobId)}
    done="Application sent. The employer can now see your profile and contact details."
  >
    Apply for this job
  </MemberButton>
);
