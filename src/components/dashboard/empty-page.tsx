import { Button } from "@/components/ui/button";
import { Nothing } from "./parts";

/** When the address asks for a page after the last one. */
export const EmptyPage = ({
  page,
  onFirst,
}: {
  page: number;
  onFirst: () => void;
}) => (
  <div className="grid justify-items-start gap-3">
    <Nothing>There is nothing on page {page}.</Nothing>
    <Button type="button" variant="outline" onClick={onFirst}>
      Go to page 1
    </Button>
  </div>
);
