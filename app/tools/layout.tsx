import type { ReactNode } from "react";

export const metadata = {
  title: "All AI Tools – AI Tools Directory",
  description:
    "Browse all AI tools. Search, filter, and discover tools by category and pricing.",
};

export default function ToolsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
