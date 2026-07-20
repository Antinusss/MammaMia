import { useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type WaitlistStatus = "idle" | "error" | "success";

export function useWaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<WaitlistStatus>("idle");

  function submit() {
    if (!EMAIL_REGEX.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  function reset() {
    setEmail("");
    setStatus("idle");
  }

  return { email, setEmail, status, submit, reset };
}
