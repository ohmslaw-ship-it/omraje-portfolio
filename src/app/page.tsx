import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowIWork from "@/components/HowIWork";
import ProjectRow from "@/components/ProjectRow";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectRow />
        <HowIWork />
        <About />
        <Contact />
      </main>
    </>
  );
}