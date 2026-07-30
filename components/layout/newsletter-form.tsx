"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

interface NewsletterFormProps {
  inverted?: boolean;
}

export function NewsletterForm({ inverted = false }: NewsletterFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  function onSubmit(values: NewsletterValues) {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        toast.success(`You're subscribed! Look out for offers at ${values.email}.`);
        reset();
        resolve();
      }, 500);
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-1.5">
      <div className="flex gap-2">
        <Input
          type="email"
          placeholder="you@example.com"
          aria-label="Email address"
          className={cn(inverted && "bg-background/95 border-transparent")}
          {...register("email")}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          variant={inverted ? "secondary" : "default"}
          className="shrink-0 gap-1.5"
        >
          <Send className="size-4" />
          Subscribe
        </Button>
      </div>
      {errors.email && (
        <p className={cn("text-xs", inverted ? "text-accent" : "text-destructive")}>{errors.email.message}</p>
      )}
    </form>
  );
}
