function ProjectCard({ project }) {
  return (
    <div className="project-item">
      <div className="project-icon">×</div>

      <div className="project-text">
        <h4>{project.name}</h4>
        <p>{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectCard;