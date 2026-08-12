import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="section text-center">
      <div className="container-narrow">
        <h1 className="page-heading">404</h1>
        <p className="page-subheading">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary mt-3">Go Home</Link>
      </div>
    </section>
  );
}

export default NotFound;
