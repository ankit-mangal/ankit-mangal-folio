import type { Metadata } from "next";

// Section is still in progress; keep it out of search results until it ships.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function MachineCodingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
