import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Work from "@/components/Work";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <Work />
      <Experience />
    </main>
  );
}
