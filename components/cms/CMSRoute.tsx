import { draftMode } from "next/headers";
import type { ReactNode } from "react";
import { queryRoutedContentByPath } from "@/lib/cms/query";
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
  const [routed, draft] = await Promise.all([
    queryRoutedContentByPath(path),
    draftMode(),
  ]);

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
