import { projects } from "@/data/portfolio";
import Section from "../ui/Section";
import FolioCard from "./FolioCard";
import Timeline from "./Timeline";

export default function Works() {
  return (
    <Section id="work" className="shell pt-20 md:pt-28">
      <h2 className="section-title">Projects</h2>
      <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 lg:gap-8">
        {projects.map((project, index) => (
          <FolioCard
            key={project.title}
            project={project}
            featured={index === 0}
          />
        ))}
      </div>
      <Timeline />
    </Section>
  );
}
