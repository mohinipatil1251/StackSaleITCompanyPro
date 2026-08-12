function About() {
  return (
    <section className="section">
      <div className="container-narrow">
        <h1 className="page-heading">About ITCompanyPro</h1>
        <p className="page-subheading mt-3" style={{ maxWidth: '800px' }}>
          ITCompanyPro is a modern software company delivering clean, scalable, production-ready
          solutions for startups and enterprises. We follow Clean Architecture, Repository Pattern,
          and industry best practices in every project we build.
        </p>

        <div className="row mt-5 g-4">
          <div className="col-12 col-md-6">
            <div className="app-card h-100">
              <h4 className="text-warning">Our Mission</h4>
              <p className="mb-0">To build reliable, maintainable software that helps businesses grow.</p>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="app-card h-100">
              <h4 className="text-warning">Our Vision</h4>
              <p className="mb-0">To become a trusted technology partner for companies worldwide.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
