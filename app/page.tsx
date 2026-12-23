import type { Metadata } from "next";
import HomePage from "@/components/home-page";

export const metadata: Metadata = {
  title: "Industrial Solutions in Sohar, Oman",
  description:
    "Ghadfan Modern Trad. Projects Asstd. supports industrial projects in Oman with prefabricated steel structures, pipeline fabrication and refinery support works."
};

export default function Home() {
  return <HomePage />;
}
