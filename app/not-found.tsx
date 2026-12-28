import type { Metadata } from "next";
import { ParticleNotFound } from "@/components/ui/particle-not-found";

export const metadata: Metadata = {
  title: "Page not found (404) | Marcus Hartmann",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main>
      <ParticleNotFound />
    </main>
  );
}
