function ServiceCard({ title, description }) {
  return (
    <div className="app-card h-100">
      <h4 className="text-warning mb-2">{title}</h4>
      <p className="mb-0">{description}</p>
    </div>
  );
}

export default ServiceCard;
