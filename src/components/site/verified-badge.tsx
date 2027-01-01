import { BadgeCheck } from "lucide-react";
import type { Verification } from "@/interfaces/verification.interface";
import { Tooltip } from "@/components/ui/tooltip";

/** Goes right after a name. Shows nothing unless the record is verified. */
export const VerifiedBadge = ({
  status,
  className = "size-5 align-[-4px]",
}: {
  status: Verification;
  className?: string;
}) =>
  status === "VERIFIED" && (
    <Tooltip text="Verified: an officer checked this">
      <BadgeCheck
        role="img"
        aria-label="Verified"
        className={`ml-1.5 inline fill-forest text-white ${className}`}
      />
    </Tooltip>
  );
