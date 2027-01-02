"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, TextArea } from "@/components/ui/field";
import { useSendEnquiry } from "@/hooks/mutations/use-send-enquiry";
import { useReady } from "@/hooks/use-ready";
import type { EnquiryTarget } from "@/interfaces/public-actions.interface";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(120),
  email: z.email("Enter a valid email address."),
  message: z.string().trim().min(1, "Write your enquiry.").max(1000),
});
type Values = z.infer<typeof schema>;

const words = {
  member: {
    label: "Your enquiry",
    button: "Send enquiry",
    sent: "Enquiry sent. The reply will come to your email.",
  },
  hub: {
    label: "Your message",
    button: "Send message",
    sent: "Message sent. We will reply to your email.",
  },
};

/** Without a `target` it writes to the hub itself. `from` fills in who is writing. */
export function EnquiryForm({
  target,
  from,
  onSent,
}: {
  target?: EnquiryTarget;
  from?: Pick<Values, "name" | "email">;
  onSent?: () => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "", ...from },
  });
  const ready = useReady();
  const text = target ? words.member : words.hub;
  const send = useSendEnquiry();
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={handleSubmit((v) =>
        send.mutate(
          { ...v, ...target },
          {
            onSuccess: () => {
              toast.success(text.sent);
              reset();
              onSent?.();
            },
          },
        ),
      )}
    >
      <Field
        label="Your name"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
      <Field
        label="Your email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <TextArea
        label={text.label}
        maxLength={1000}
        error={errors.message?.message}
        {...register("message")}
      />
      <Button variant="forest" pending={send.isPending} disabled={!ready}>
        {send.isPending ? "Sending…" : text.button}
      </Button>
    </form>
  );
}
