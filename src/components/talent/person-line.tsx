import { Initials } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";

/** One person in a short list on a dashboard, with one button. */
export const PersonLine = ({
  name,
  badge,
  text,
  aside,
  action,
  onOpen,
}: {
  name: string;
  badge?: React.ReactNode;
  text: string;
  aside?: React.ReactNode;
  action: string;
  onOpen: () => void;
}) => (
  <li className="flex items-center gap-3.5 py-4">
    <Initials name={name} />
    <div className="min-w-0 flex-1">
      <h3 className="text-[15px] font-semibold">
        {name}
        {badge}
      </h3>
      <p className="text-sm text-muted">{text}</p>
    </div>
    {aside && <span className="text-sm text-muted max-sm:hidden">{aside}</span>}
    <Button
      type="button"
      variant="outline"
      aria-label={`${action} ${name}`}
      onClick={onOpen}
    >
      {action}
    </Button>
  </li>
);
