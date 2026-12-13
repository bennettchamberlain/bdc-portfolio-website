import type { Metadata } from "next";
import Container from "@/components/Container";
import ExperienceSection from "@/components/ExperienceSection/Experience";
import Navbar from "@/components/Navbar";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `About — ${site.name}`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Container>
        <Navbar />
        <div className="pt-24 md:pt-28">
          <SectionHeading title="Experience" rule={false} />
          <ExperienceSection />
        </div>
      </Container>
    </div>
  );
}
