import { draftMode } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import type { ReactNode } from "react";
import { queryRoutedContentByPath } from "@/lib/cms/query";
import { markFallbackRenderUncached } from "@/lib/cms/safe";
import LivePreviewListener from "@/components/cms/LivePreviewListener";
import RenderRoutedContent from "@/components/cms/RenderRoutedContent";

export default async function CMSRoute({
  path,
  children,
  standalone = false,
}: {
  path: string;
  children: ReactNode;
  standalone?: boolean;
}) {
  const draft = await draftMode();

  let routed: Awaited<ReturnType<typeof queryRoutedContentByPath>> = null;
  try {
    routed = await queryRoutedContentByPath(path);
  } catch (error) {
    unstable_rethrow(error);
    // CMS-only routes must not turn a lookup error into notFound(): that
    // would cache a 404. Designed pages keep their coded UI for this request
    // only, after connection(), so ISR regeneration fails and the last good
    // page stays up.
    if (standalone) throw error;
    console.error("[cms]", error);
    await markFallbackRenderUncached();
    return children;
  }

  if (!routed) return children;

  const preview = draft.isEnabled ? <LivePreviewListener /> : null;

  // Designed pages keep their UI. Import stubs (title + one line of copy)
  // used to replace the whole homepage when published. CMS-only routes still
  // use `standalone` so Payload posts with no coded page can render.
  if (!standalone) {
    return (
      <>
        {preview}
        {children}
      </>
    );
  }

  return (
    <>
      {preview}
      <RenderRoutedContent doc={routed.doc} standalone={standalone} />
    </>
  );
}
