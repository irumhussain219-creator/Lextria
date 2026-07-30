"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { TextField } from "@/components/forms/text-field";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactValues } from "@/lib/validations/contact";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  function onSubmit(values: ContactValues) {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        toast.success(`Thanks, ${values.name}! We'll get back to you within one business day.`);
        reset();
        resolve();
      }, 500);
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Full Name" registration={register("name")} error={errors.name} />
        <TextField label="Email" registration={register("email")} error={errors.email} type="email" />
      </div>
      <TextField label="Subject" registration={register("subject")} error={errors.subject} />
      <Field>
        <FieldLabel htmlFor="message">Message</FieldLabel>
        <Textarea id="message" rows={5} aria-invalid={!!errors.message} {...register("message")} />
        <FieldError errors={errors.message ? [errors.message] : undefined} />
      </Field>
      <Button type="submit" disabled={isSubmitting} className="gap-1.5 sm:w-fit">
        <Send className="size-4" />
        Send Message
      </Button>
    </form>
  );
}
