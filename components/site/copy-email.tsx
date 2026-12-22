"use client";

import { useState } from "react";
import { toast } from "sonner";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast("Email address copied");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast(`Couldn't copy. The address is ${email}`);
    }
  };

  return (
    <button type="button" onClick={copy} className="textlink">
      {copied ? "Copied" : "Copy the address"}
    </button>
  );
}
