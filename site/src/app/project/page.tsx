import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${SITE_URL}/publications`,
  },
};

export default function ProjectPage() {
  redirect("/publications");
}
