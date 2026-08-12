import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

function Careers() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingJobId, setApplyingJobId] = useState(null);
  const [form, setForm] = useState({ applicantName: '', email: '', phone: '', resumeUrl: '' });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    axiosClient
      .get('/jobs')
      .then((res) => setJobs(res.data))
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, []);

  const startApply = (jobId) => {
    setApplyingJobId(jobId);
    setStatus(null);
    setForm({ applicantName: '', email: '', phone: '', resumeUrl: '' });
  };

  const handleSubmit = async (e, jobId) => {
    e.preventDefault();
    setStatus(null);
    try {
      await axiosClient.post(`/jobs/${jobId}/apply`, { ...form, jobPostingId: jobId });
      setStatus({ type: 'success', message: 'Application submitted successfully!' });
      setApplyingJobId(null);
    } catch {
      setStatus({ type: 'danger', message: 'Something went wrong. Please try again.' });
    }
  };

  return (
    <section className="section">
      <div className="container-narrow">
        <h1 className="page-heading text-center">Careers</h1>
        <p className="page-subheading text-center mb-4">Join our team and build great software with us.</p>

        {loading && <p className="text-center text-muted">Loading open positions...</p>}
        {!loading && jobs.length === 0 && (
          <p className="text-center text-muted">No open positions right now — check back soon.</p>
        )}

        {status && (
          <div className={`alert alert-${status.type} text-center`} role="alert">
            {status.message}
          </div>
        )}

        <div className="d-flex flex-column gap-3">
          {jobs.map((job) => (
            <div key={job.id} className="app-card">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
                <div>
                  <h4 className="text-warning mb-1">{job.title}</h4>
                  <p className="mb-0 small">{job.department} &middot; {job.location}</p>
                </div>
                <button className="btn btn-warning fw-bold" onClick={() => startApply(job.id)}>
                  Apply Now
                </button>
              </div>
              <p className="mt-3 mb-0">{job.description}</p>

              {applyingJobId === job.id && (
                <form className="row g-3 mt-3" onSubmit={(e) => handleSubmit(e, job.id)}>
                  <div className="col-12 col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Full Name"
                      required
                      value={form.applicantName}
                      onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Phone"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <input
                      type="url"
                      className="form-control"
                      placeholder="Resume URL (Google Drive / LinkedIn)"
                      value={form.resumeUrl}
                      onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                    />
                  </div>
                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-light fw-bold">Submit Application</button>
                    <button type="button" className="btn btn-outline-light" onClick={() => setApplyingJobId(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Careers;
