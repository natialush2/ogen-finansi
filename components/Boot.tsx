"use client";
// Once per load: keep where the visitor came from, and resend a lead that failed last time.
import { useEffect } from "react";
import { captureAttribution } from "@/lib/track";
import { flushOutbox } from "@/lib/lead";

export default function Boot() {
  useEffect(() => {
    captureAttribution();
    void flushOutbox();
  }, []);
  return null;
}
