"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contactSchema, type ContactInput } from "@/lib/validations";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit(async (values) => {
        setStatus("idle");
        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          });
          const json = await response.json();
          if (!json.success) {
            setStatus("error");
            setMessage(json.error);
            return;
          }
          setStatus("success");
          setMessage("Message received. We will reply shortly.");
          reset();
        } catch {
          setStatus("error");
          setMessage("Unable to send right now.");
        }
      })}
    >
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Name</span>
        <Input {...register("name")} />
        {errors.name ? <span className="mt-1 block text-xs text-red-700">{errors.name.message}</span> : null}
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Email</span>
        <Input type="email" {...register("email")} />
        {errors.email ? <span className="mt-1 block text-xs text-red-700">{errors.email.message}</span> : null}
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Message</span>
        <textarea
          className="min-h-32 w-full rounded-[8px] border border-border bg-card px-3.5 py-3 text-sm"
          {...register("message")}
        />
        {errors.message ? <span className="mt-1 block text-xs text-red-700">{errors.message.message}</span> : null}
      </label>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
      {status === "success" ? <p className="text-sm text-accent">{message}</p> : null}
      {status === "error" ? <p className="text-sm text-red-700">{message}</p> : null}
    </form>
  );
}
