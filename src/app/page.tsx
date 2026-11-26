import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import ProjectIndex from "@/components/ProjectIndex";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectIndex />
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
        <About />
        <Contact />
      </main>
    </>
  );
}