"use client";
import { MessageList, messageStatuses } from "@/components/dashboard/messages";
import { PageHead } from "@/components/dashboard/parts";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { useHubMessages } from "@/hooks/queries/use-enquiries";
import { useWaitingWork } from "@/hooks/queries/use-reports";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import type { Enquiry, EnquiryFilter } from "@/interfaces/enquiry.interface";

const statuses = Object.keys(messageStatuses) as Enquiry["status"][];

/** Messages to the hub itself. Those to a business or a person stay with them. */
export function HubMessages() {
  const { filter, change } = useUrlFilter<EnquiryFilter>(
    { status: "", page: 1, limit: 10 },
    { status: oneOf(statuses) },
  );
  const unread = useWaitingWork().data?.messages ?? undefined;
  return (
    <>
      <PageHead
        title="Messages"
        intro="Sent to the hub, newest first. Reply by email or phone, then mark the message as replied."
      />
      <FilterTabs
        value={filter.status}
        onChange={(status) => change({ status })}
        tabs={[
          { value: "", label: "All" },
          ...statuses.map((value) => ({
            value,
            label: messageStatuses[value][0],
            count: value === "NEW" ? unread : undefined,
          })),
        ]}
      />
      <MessageList
        query={useHubMessages(filter)}
        empty={filter.status ? "No messages here." : "No messages yet."}
        onPage={(page) => change({ page })}
      />
    </>
  );
}
