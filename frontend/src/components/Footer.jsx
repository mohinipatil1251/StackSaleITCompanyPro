function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="text-white mt-5" style={{ background: '#0b1f8f' }}>
      <div
        className="d-flex flex-column flex-md-row justify-content-between gap-4 py-5 px-3"
        style={{ maxWidth: '1280px', margin: '0 auto' }}
      >
        <div className="text-center text-md-start">
          <h5 className="text-warning">ITCompanyPro</h5>
          <p className="mb-0 small">Building modern, scalable software solutions.</p>
        </div>

        <div className="text-center">
          <h6 className="text-warning">Quick Links</h6>
          <div className="d-flex flex-column">
            <a href="/services" className="text-white-50 text-decoration-none small mb-1">Services</a>
            <a href="/portfolio" className="text-white-50 text-decoration-none small mb-1">Portfolio</a>
            <a href="/careers" className="text-white-50 text-decoration-none small">Careers</a>
          </div>
        </div>

        <div className="text-center text-md-end">
          <h6 className="text-warning">Contact</h6>
          <p className="mb-0 small">hello@itcompanypro.com</p>
          <p className="mb-0 small">+91 00000 00000</p>
        </div>
      </div>

      <div className="text-center py-3 small" style={{ background: '#062070' }}>
        &copy; {year} ITCompanyPro. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
