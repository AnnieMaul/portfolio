import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-header">
        <div>
          <p className="section-label">Case Studies</p>
          <h2 className="section-title">Projects & Success Stories</h2>
        </div>
        <p className="section-note">
          Projects marked NDA show outcomes and metrics only. Sensitive
          design assets, client names, and internal strategy are protected.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
