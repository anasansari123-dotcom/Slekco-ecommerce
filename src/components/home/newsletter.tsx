"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { newsletterSchema, type NewsletterInput } from "@/lib/validations";

export function Newsletter() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
  });

  return (
    <section className="py-8 pb-20">
      <Container>
        <div className="rounded-[22px] border border-border bg-card px-6 py-12 text-center sm:px-12">
          <p className="eyebrow">Newsletter</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Stay in the loop.</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Get first access to new arrivals, exclusive drops and special offers.
          </p>
          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={handleSubmit(async (values) => {
              setStatus("idle");
              try {
                const response = await fetch("/api/newsletter", {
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
                setMessage("You are on the list.");
                reset();
              } catch {
                setStatus("error");
                setMessage("Something went wrong. Try again.");
              }
            })}
          >
            <div className="flex-1 text-left">
              <Input
                type="email"
                placeholder="Email address"
                aria-label="Email address"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
              />
              {errors.email ? (
                <p className="mt-1.5 text-xs text-red-700">{errors.email.message}</p>
              ) : null}
            </div>
            <Button type="submit" disabled={isSubmitting} className="sm:w-32">
              {isSubmitting ? "Sending…" : "Subscribe"}
            </Button>
          </form>
          {status === "success" ? <p className="mt-4 text-sm text-accent">{message}</p> : null}
          {status === "error" ? <p className="mt-4 text-sm text-red-700">{message}</p> : null}
        </div>
      </Container>
    </section>
  );
}
