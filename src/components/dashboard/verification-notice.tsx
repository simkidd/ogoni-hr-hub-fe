import { Clock, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { textLink } from "@/components/site/section";
import type { Verification } from "@/interfaces/verification.interface";

const messages: Record<
  Exclude<Verification, "VERIFIED">,
  [title: string, text: string]
> = {
  PENDING: [
    "An officer is checking your business",
    "You can use your dashboard and apply for funding while you wait.",
  ],
  CHANGES_REQUESTED: [
    "An officer asked you to change something",
    "Ask at your community centre what to change. Saving your business sends it back to be checked.",
  ],
  REJECTED: [
    "Your business was not approved",
    "It is not shown in the public directory. Your community centre can tell you why.",
  ],
};

/** Shows nothing for a verified business. */
export function BusinessNotice({
  status,
  editHref,
}: {
  status: Verification;
  editHref?: string;
}) {
  if (status === "VERIFIED") return null;
  const [title, text] = messages[status];
  const waiting = status === "PENDING";
  const Icon = waiting ? Clock : TriangleAlert;
  return (
    <div className="flex gap-3.5 rounded border border-gold bg-[#fdf6e6] p-4 sm:px-5">
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-[15px]">{text}</p>
        {!waiting && (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
            {editHref && (
              <Link href={editHref} className={textLink}>
                Edit business
              </Link>
            )}
            <Link href="/centres" className={textLink}>
              Find a centre
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
