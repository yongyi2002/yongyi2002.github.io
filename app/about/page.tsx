import type { Metadata } from "next";
import { profile } from "@/lib/profile";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name} — background, publications and contact.`,
};

export default function AboutPage() {
  return <AboutView />;
}
