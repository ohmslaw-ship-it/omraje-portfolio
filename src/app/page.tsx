import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowIWork from "@/components/HowIWork";
import LineLoader from "@/components/LineLoader";
import ProjectRow from "@/components/ProjectRow";
export default function Home() {
  return (
    <>
      <LineLoader />
      <Header />
      <main className="relative z-0">
        <Hero />
        <ProjectRow />
        <HowIWork />
        <About />
        <Contact />
      </main>
    </>
  );
}