import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { profile } from "@/lib/profile-data";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Tests } from "@/components/site/Tests";
import { Blog } from "@/components/site/Blog";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.title} ${profile.name} — Kendinizi Anlama Yolculuğu` },
      {
        name: "description",
        content: profile.meta.description,
      },
      { property: "og:title", content: `${profile.title} ${profile.name}` },
      {
        property: "og:description",
        content: profile.meta.ogDescription,
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Tests />
      <Blog />
      <Testimonials />
      <Contact />
      <Footer />
      <Toaster position="top-center" richColors />
    </main>
  );
}
