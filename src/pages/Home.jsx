import Hero from "../components/Hero";
import Manifesto from "../components/chapters/Manifesto";
import FeaturedWork from "../components/chapters/FeaturedWork";
import WorksBridge from "../components/chapters/WorksBridge";
import StatementVideo from "../components/StatementVideo";
import AboutChapter from "../components/chapters/About";
import SkillsChapter from "../components/chapters/Skills";
import CertificationsChapter from "../components/chapters/Certifications";
import ContactChapter from "../components/chapters/Contact";

// Homepage chapters:
// 01 Hero → 02 Manifesto → 03 Featured work → 04 Works bridge →
// 05 Showreel → 06 About → 07 Skills → 08 Certifications → 09 Contact
function Home() {
  return (
    <main>
      <Hero />
      <Manifesto />
      <FeaturedWork />
      <WorksBridge />
      <StatementVideo />
      <AboutChapter />
      <SkillsChapter />
      <CertificationsChapter />
      <ContactChapter />
    </main>
  );
}

export default Home;
