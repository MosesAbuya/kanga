import type { Metadata } from "next";
import pages from "@/../content/p1-pages.json";
import HomePage from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Kanga High School" },
  description: pages["/"].description,
  openGraph: {
    title: "Kanga High School",
    description: pages["/"].description,
    type: "website",
  },
};

export default function Home() {
  return <HomePage />;
}
