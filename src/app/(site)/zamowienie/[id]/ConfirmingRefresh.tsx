"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Polls server state briefly after Stripe redirect while the webhook marks the order paid. */
export function ConfirmingRefresh() {
  const router = useRouter();
  useEffect(() => {
    let attempts = 0;
    const id = setInterval(() => {
      attempts += 1;
      router.refresh();
      if (attempts >= 10) clearInterval(id);
    }, 2500);
    return () => clearInterval(id);
  }, [router]);
  return null;
}

