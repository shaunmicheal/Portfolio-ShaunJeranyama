import Hero from "../components/Hero";
import Manifesto from "../components/chapters/Manifesto";
import FeaturedWork from "../components/chapters/FeaturedWork";
import WorksBridge from "../components/chapters/WorksBridge";
import StatementVideo from "../components/StatementVideo";
import AboutChapter from "../components/chapters/About";
import SkillsChapter from "../components/chapters/Skills";
import ContactChapter from "../components/chapters/Contact";

// Homepage chapters in order:
// 01 Hero → 02 Manifesto → 03 Featured work → 04 Works bridge → 05 Showreel →
// 06 About → 07 Skills → 08 Contact/closing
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
      <ContactChapter />
    </main>
  );
}

export default Home;
