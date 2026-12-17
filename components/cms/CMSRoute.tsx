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
  const draft = await draftMode();
  const preview = draft.isEnabled ? <LivePreviewListener /> : null;

  // Designed pages always keep their component. A published Payload document
  // must not swap that markup for the generic block renderer. Generic blocks
  // are only for routes that have no designed component (standalone CMS posts).
  // Import stubs (title + one line of copy) used to replace the whole homepage
  // when published; CMS-only routes still use `standalone` so Payload posts
  // with no coded page can render.
  if (!standalone) {
    return (
      <>
        {preview}
        {children}
      </>
    );
  }

  const routed = await queryRoutedContentByPath(path);
  if (!routed) return children;

  return (
    <>
      {preview}
      <RenderRoutedContent doc={routed.doc} standalone={standalone} />
    </>
  );
}
