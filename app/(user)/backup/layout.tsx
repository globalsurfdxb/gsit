import type { Metadata } from "next";

// Backup copies of old pages, kept for review only: keep every page in this folder out of search results
export const metadata: Metadata = {
  robots: { index: false },
};

export default function BackupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
