import ConnectLinks from "@/components/ConnectLinks";
import Hero from "@/components/Hero";
import HomeStructuredData from "@/components/HomeStructuredData";
import RecentWriting from "@/components/RecentWriting";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <div className="mx-auto max-w-3xl">
        <Hero />
        <SkillsSection />
        <RecentWriting />
        <ConnectLinks />
      </div>
    </>
  );
}
