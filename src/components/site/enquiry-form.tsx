"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, TextArea } from "@/components/ui/field";
import { useSendEnquiry } from "@/hooks/mutations/use-send-enquiry";
import type { EnquiryTarget } from "@/interfaces/public-actions.interface";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(120),
  email: z.email("Enter a valid email address."),
  message: z.string().trim().min(1, "Write your enquiry.").max(1000),
});
type Values = z.infer<typeof schema>;

export function EnquiryForm({ target }: { target: EnquiryTarget }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });
  const send = useSendEnquiry();
  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit((v) => send.mutate({ ...v, ...target }, { onSuccess: () => reset() }))}>
      <Field label="Your name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <Field label="Your email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextArea label="Your enquiry" maxLength={1000} error={errors.message?.message} {...register("message")} />
      <Button variant="forest" disabled={send.isPending}>{send.isPending ? "Sending…" : "Send enquiry"}</Button>
      <p role="status" className="text-sm text-muted empty:hidden">{send.isSuccess ? "Enquiry sent. The reply will come to your email." : ""}</p>
      {send.error && <p role="alert" className="text-sm text-red-700">{send.error.message}</p>}
    </form>
  );
}
