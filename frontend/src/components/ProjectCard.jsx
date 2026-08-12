function ProjectCard({ title, description, imageUrl, techStack, projectUrl }) {
  return (
    <div className="app-card h-100 d-flex flex-column">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="rounded mb-3"
          style={{ width: '100%', height: '180px', objectFit: 'cover' }}
        />
      )}
      <h4 className="text-warning mb-2">{title}</h4>
      <p className="mb-2 flex-grow-1">{description}</p>
      {techStack && <p className="small mb-2"><strong>Tech:</strong> {techStack}</p>}
      {projectUrl && (
        <a href={projectUrl} target="_blank" rel="noreferrer" className="btn btn-warning btn-sm align-self-start">
          View Project
        </a>
      )}
    </div>
  );
}

export default ProjectCard;
