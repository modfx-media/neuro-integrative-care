"use client";

import { useSearchParams } from "next/navigation";

export default function AssessmentErrorCopy({
  expiredCopy,
  fallbackCopy,
}: {
  expiredCopy: string;
  fallbackCopy: string;
}) {
  const errorMsg = useSearchParams().get("error_msg");
  return errorMsg?.toLowerCase().includes("expired") ? expiredCopy : fallbackCopy;
}
