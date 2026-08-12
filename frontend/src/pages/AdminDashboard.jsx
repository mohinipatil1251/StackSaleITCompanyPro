import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext.jsx';

function AdminDashboard() {
  const { user, logout } = useAuth();
  const [messages, setMessages] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axiosClient.get('/contact').then((res) => res.data).catch(() => []),
      axiosClient.get('/jobs/applications').then((res) => res.data).catch(() => [])
    ]).then(([contactData, appData]) => {
      setMessages(contactData);
      setApplications(appData);
      setLoading(false);
    });
  }, []);

  return (
    <section className="section">
      <div className="container-narrow">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-4">
          <h1 className="page-heading mb-0">Welcome, {user?.fullName}</h1>
          <button className="btn btn-outline-primary" onClick={logout}>Log Out</button>
        </div>

        {loading && <p className="text-muted">Loading dashboard data...</p>}

        {!loading && (
          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <h4>Contact Messages ({messages.length})</h4>
              <div className="d-flex flex-column gap-2">
                {messages.map((m, idx) => (
                  <div key={idx} className="app-card">
                    <strong>{m.name}</strong> &mdash; {m.email}
                    <p className="mb-0 mt-1 small">{m.message}</p>
                  </div>
                ))}
                {messages.length === 0 && <p className="text-muted small">No messages yet.</p>}
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <h4>Job Applications ({applications.length})</h4>
              <div className="d-flex flex-column gap-2">
                {applications.map((a) => (
                  <div key={a.id} className="app-card">
                    <strong>{a.applicantName}</strong> &mdash; {a.jobTitle}
                    <p className="mb-0 mt-1 small">{a.email} &middot; {a.phone}</p>
                  </div>
                ))}
                {applications.length === 0 && <p className="text-muted small">No applications yet.</p>}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminDashboard;
