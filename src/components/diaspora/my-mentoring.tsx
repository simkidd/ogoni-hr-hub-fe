"use client";
import { useState } from "react";
import { MentorProfileBox } from "@/components/dashboard/mentoring";
import { requestStatuses } from "@/components/dashboard/mentors";
import { PageButtons } from "@/components/dashboard/page-buttons";
import { Nothing, PageHead, Tag } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { TableSkeleton } from "@/components/ui/skeleton";
import {
  useAdviceRequests,
  useMentorProfile,
} from "@/hooks/queries/use-mentorship";
import { useProfile } from "@/hooks/queries/use-profile";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { formatRecent } from "@/lib/format";
import type { AdviceRequest } from "@/interfaces/mentorship.interface";
import { AdvicePanel, byNeed } from "./advice-panel";

const tabs: {
  value: "" | "new" | "active" | "ended";
  label: string;
  holds: AdviceRequest["status"][];
  nothing: string;
}[] = [
  {
    value: "",
    label: "All",
    holds: ["PENDING", "ACCEPTED", "DECLINED", "ENDED"],
    nothing: "Nobody has asked for your advice yet.",
  },
  {
    value: "new",
    label: "New requests",
    holds: ["PENDING"],
    nothing: "Nobody is waiting for an answer.",
  },
  {
    value: "active",
    label: "Mentoring",
    holds: ["ACCEPTED"],
    nothing: "You are not mentoring anyone right now.",
  },
  {
    value: "ended",
    label: "Ended",
    holds: ["DECLINED", "ENDED"],
    nothing: "Nothing has ended.",
  },
];

/** People who ask this person for advice, and what they offer. */
export function MyMentoring() {
  const profile = useProfile();
  const mentor = useMentorProfile();
  const requests = useAdviceRequests();
  const {
    filter: { tab, page, limit },
    change,
  } = useUrlFilter<{
    tab: (typeof tabs)[number]["value"];
    page: number;
    limit: number;
  }>({ tab: "", page: 1, limit: 10 }, { tab: oneOf(tabs.map((t) => t.value)) });
  const [opened, setOpened] = useState<string | null>(null);
  const all = requests.data ?? [];
  return (
    <>
      <PageHead
        title="Mentoring"
        intro="People who ask for your advice, longest waiting first."
      />
      <FilterTabs
        value={tab}
        onChange={(tab) => change({ tab })}
        tabs={tabs.map(({ value, label, holds }) => ({
          value,
          label,
          count:
            requests.data && all.filter((r) => holds.includes(r.status)).length,
        }))}
      />
      <QueryState
        queries={[requests, mentor, profile]}
        skeleton={<TableSkeleton rows={5} />}
      >
        {() => {
          const chosen = tabs.find((t) => t.value === tab)!;
          const shown = all
            .filter((r) => chosen.holds.includes(r.status))
            .sort(byNeed);
          const totalPages = Math.max(1, Math.ceil(shown.length / limit));
          const at = Math.min(page, totalPages);
          const list = shown.length ? (
            <RecordTable
              columns={["Name", "Wants advice on", "Asked", "Status"]}
              rows={shown.slice((at - 1) * limit, at * limit).map((r) => {
                const [label, tone] = requestStatuses[r.status];
                const action = r.status === "PENDING" ? "Review" : "View";
                return {
                  id: r.id,
                  cells: [
                    r.mentee.name,
                    r.topic,
                    formatRecent(r.createdAt),
                    <Tag key="status" tone={tone}>
                      {label}
                    </Tag>,
                  ],
                  actions: (
                    <Button
                      type="button"
                      variant="outline"
                      aria-label={`${action} ${r.mentee.name}`}
                      onClick={() => setOpened(r.id)}
                    >
                      {action}
                    </Button>
                  ),
                };
              })}
              footer={
                <PageButtons
                  meta={{ page: at, limit, total: shown.length, totalPages }}
                  onPage={(page) => change({ page })}
                />
              }
            />
          ) : (
            <Nothing>{chosen.nothing}</Nothing>
          );
          const offer = (
            // The key keeps its open form when the box moves below the list.
            <MentorProfileBox
              key="offer"
              mentor={mentor.data!}
              verification={profile.data!.verification}
            />
          );
          // Before there is an offer, making one comes first.
          return mentor.data ? (
            <>
              {list}
              {offer}
            </>
          ) : (
            <>
              {offer}
              {all.length > 0 && list}
            </>
          );
        }}
      </QueryState>
      <AdvicePanel
        request={all.find((r) => r.id === opened) ?? null}
        onClose={() => setOpened(null)}
      />
    </>
  );
}
