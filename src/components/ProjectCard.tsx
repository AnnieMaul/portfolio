import { Project } from "@/data/projects";

interface Props {
  project: Project;
}

const sizeClass: Record<Project["size"], string> = {
  wide: "card-wide",
  narrow: "card-narrow",
  standard: "card-standard",
};

export default function ProjectCard({ project }: Props) {
  return (
    <article className={`project-card ${sizeClass[project.size]}`}>
      {/* Top row */}
      <div className="card-top">
        <div className="card-index-cat">
          <span className="card-index">/{project.index}</span>
          <span className="card-category">{project.category}</span>
        </div>
        {project.nda && (
          <span className="nda-badge">
            <span className="nda-badge-dot" />
            NDA Protected
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="card-title">{project.title}</h3>

      {/* Outcome / description */}
      {project.nda ? (
        <>
          <p className="card-summary-blur" aria-hidden="true">
            {project.summary}
          </p>
          <div className="nda-notice">
            <span>🔒</span>
            Specific details are protected under NDA. Metrics and outcomes are shareable.
          </div>
        </>
      ) : (
        <p className="card-outcome">{project.outcome}</p>
      )}

      {/* Metrics */}
      <div className="card-metrics">
        {project.metrics.map((m) => (
          <div className="metric" key={m.label}>
            <span className="metric-value">{m.value}</span>
            <span className="metric-label">{m.label}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="card-footer">
        <div className="card-tags">
          {project.tags.slice(0, 4).map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
        <span className="card-year">{project.year}</span>
      </div>
    </article>
  );
}
