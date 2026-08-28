"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/components/ui/reveal";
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
    <section className="bg-ink py-16 text-background sm:py-24">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-accent">The list</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-6xl">
            First to the drop. <span className="italic text-gradient">Never the noise.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-background/65">
            New arrivals, house exclusives, and the edit — delivered before it hits the floor.
          </p>
          <form
            className="mx-auto mt-10 flex max-w-lg flex-col gap-3 sm:flex-row"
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
                className="h-12 rounded-[2px] border-background/20 bg-background/5 text-background placeholder:text-background/45"
                {...register("email")}
              />
              {errors.email ? (
                <p className="mt-1.5 text-xs text-red-300">{errors.email.message}</p>
              ) : null}
            </div>
            <Button type="submit" variant="inverse" disabled={isSubmitting} className="h-12 sm:w-36">
              {isSubmitting ? "Sending…" : "Subscribe"}
            </Button>
          </form>
          {status === "success" ? <p className="mt-4 text-sm text-accent">{message}</p> : null}
          {status === "error" ? <p className="mt-4 text-sm text-red-300">{message}</p> : null}
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
