"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section } from "@/components/ui/section";
import { useWaitlistForm } from "@/lib/hooks/use-waitlist-form";

export function FinalCta() {
  const { email, setEmail, status, submit } = useWaitlistForm();

  return (
    <Section className="text-center">
      <h2 className="text-3xl font-semibold text-charcoal">Join the waitlist</h2>
      {status === "success" ? (
        <p className="mt-6 text-lg text-forest">
          You&apos;re on the list! We&apos;ll be in touch soon.
        </p>
      ) : (
        <form
          className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <Input
            id="waitlist-email"
            type="text"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Button type="submit" className="bg-forest hover:bg-forest/90">
            Join the waitlist
          </Button>
        </form>
      )}
      {status === "error" && (
        <p className="mt-3 text-sm text-coral">Enter a valid email address.</p>
      )}
    </Section>
  );
}
