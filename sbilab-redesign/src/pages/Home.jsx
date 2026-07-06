import Hero from "../components/home/Hero";
import AboutLab from "../components/home/AboutLab";
import ResearchAreas from "../components/home/ResearchAreas";
import Stats from "../components/home/Stats";
import FacultyHighlight from "../components/home/FacultyHighlight";
import Projects from "../components/home/Projects";
import PublicationsPreview from "../components/home/PublicationsPreview";
import GalleryPreview from "../components/home/GalleryPreview";

export default function Home() {
  return (
    <main className="bg-slate-50 overflow-hidden">

      {/* Hero Section */}
      <Hero />

      {/* About Lab */}
      <AboutLab />

      {/* Research Areas */}
      <ResearchAreas />

      {/* Statistics */}
      <Stats />

      {/* Featured Faculty */}
      <FacultyHighlight />

      {/* Current Research Projects */}
      <Projects />

      {/* Recent Publications */}
      <PublicationsPreview />

      {/* Gallery */}
      <GalleryPreview />

    </main>
  );
}