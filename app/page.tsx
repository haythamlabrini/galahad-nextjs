import FeaturesSection from "@/components/FeaturesSection";
import HomeStructuredData from "@/components/HomeStructuredData";
import QuickStartSection from "@/components/QuickStartSection";
import ResourcesSection from "@/components/ResourcesSection";
import TechStack from "@/components/TechStack";
import TemplateHero from "@/components/TemplateHero";

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <div className="mx-auto max-w-3xl">
        <TemplateHero />
        <FeaturesSection />
        <TechStack />
        <QuickStartSection />
        <ResourcesSection />
      </div>
    </>
  );
}
