import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import ServiceCard from '../components/ServiceCard.jsx';

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient
      .get('/services')
      .then((res) => setServices(res.data))
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section">
      <div className="container-narrow">
        <h1 className="page-heading text-center">Our Services</h1>
        <p className="page-subheading text-center mb-4">
          End-to-end technology solutions tailored to your business needs.
        </p>

        {loading && <p className="text-center text-muted">Loading services...</p>}

        {!loading && services.length === 0 && (
          <p className="text-center text-muted">No services published yet.</p>
        )}

        <div className="card-grid">
          {services.map((s) => (
            <ServiceCard key={s.id} title={s.title} description={s.description} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
