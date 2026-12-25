import type { Metadata } from "next";
import { NotFoundView } from "@/components/layout/NotFoundView";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

/** Custom bilingual 404 recovery page matching the institutional visual world. */
export default function NotFound() {
  return <NotFoundView />;
}
