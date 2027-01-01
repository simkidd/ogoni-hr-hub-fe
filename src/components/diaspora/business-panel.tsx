"use client";
import { Store } from "lucide-react";
import { useState } from "react";
import { IconBox } from "@/components/dashboard/parts";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { Tags } from "@/components/employer/skill-lists";
import { ContactModal } from "@/components/site/contact-modal";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { countOf, joined, placeOf, years } from "@/lib/format";
import type { Business } from "@/interfaces/business.interface";

/** One business from the directory, with writing to it. */
export function BusinessPanel({
  business: b,
  onClose,
}: {
  business: Business | null;
  onClose: () => void;
}) {
  const [writing, setWriting] = useState(false);
  return (
    <>
      <Drawer open={!!b} onClose={onClose} label="Business">
        {b && (
          <>
            <PanelHead
              icon={<IconBox icon={Store} />}
              title={
                <>
                  {b.name}
                  <VerifiedBadge status={b.verification} />
                </>
              }
              text={joined(", ", b.category, placeOf(b))}
              onClose={onClose}
            />
            <PanelBody>
              {b.description && (
                <Part title="About">
                  <p className="break-words whitespace-pre-line">
                    {b.description}
                  </p>
                </Part>
              )}
              {b.products.length > 0 && (
                <Part title="Products and services">
                  <Tags items={b.products} />
                </Part>
              )}
              <Part title="Details">
                <Facts
                  rows={[
                    [
                      "Running for",
                      b.yearsOperating !== null && years(b.yearsOperating),
                    ],
                    [
                      "Employs",
                      b.employeeCount !== null &&
                        countOf(b.employeeCount, "person", "people"),
                    ],
                    ["Place", placeOf(b)],
                  ]}
                />
              </Part>
            </PanelBody>
            <div className="flex gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
              <Button
                type="button"
                className="flex-1"
                onClick={() => setWriting(true)}
              >
                Contact
              </Button>
              <ButtonLink href={`/businesses/${b.id}`} variant="outline">
                Public page
              </ButtonLink>
            </div>
          </>
        )}
      </Drawer>
      <ContactModal
        to={
          writing && b ? { name: b.name, target: { businessId: b.id } } : null
        }
        onClose={() => setWriting(false)}
      />
    </>
  );
}
