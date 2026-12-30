"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { EnquiryForm } from "./enquiry-form";

export function ContactPerson({ id, name }: { id: string; name: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        type="button"
        variant="forest"
        className="w-full"
        onClick={() => setOpen(true)}
      >
        Contact {name}
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`Contact ${name}`}
      >
        <EnquiryForm
          target={{ recipientId: id }}
          onSent={() => setOpen(false)}
        />
      </Modal>
    </>
  );
}
