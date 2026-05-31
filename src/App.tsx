import { AmbientBackground } from "./components/layout/AmbientBackground";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";
import { BentoGrid } from "./components/sections/BentoGrid";
import { HeroSection } from "./components/sections/HeroSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { site } from "./lib/site";

function App() {
  const { hero_section, bento_grid_sections, projects } =
    site.content_structure;

  return (
    <>
      <AmbientBackground />
      <SiteHeader />
      <main id="main">
        <HeroSection
          headline={hero_section.headline}
          subheadline={hero_section.subheadline}
          ctaPrimary={hero_section.cta_primary}
          ctaSecondary={hero_section.cta_secondary}
          contactEmail={hero_section.contact_email}
        />
        <BentoGrid sections={bento_grid_sections} />
        <ProjectsSection projects={projects} />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
