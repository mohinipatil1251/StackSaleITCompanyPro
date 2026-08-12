import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import ProjectCard from '../components/ProjectCard.jsx';

function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient
      .get('/projects')
      .then((res) => setProjects(res.data))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section">
      <div className="container-narrow">
        <h1 className="page-heading text-center">Our Portfolio</h1>
        <p className="page-subheading text-center mb-4">A selection of projects we're proud of.</p>

        {loading && <p className="text-center text-muted">Loading projects...</p>}
        {!loading && projects.length === 0 && (
          <p className="text-center text-muted">No projects published yet.</p>
        )}

        <div className="card-grid">
          {projects.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
