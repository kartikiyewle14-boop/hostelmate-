import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getComplaintAnalytics } from '../services/dashboardService';

function ComplaintAnalytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getComplaintAnalytics();
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <div className="container mt-5"><p>Loading...</p></div>;
  }

  const percent = (value) =>
    data && data.total > 0 ? Math.round((value / data.total) * 100) : 0;

  const maxMonthly = data
    ? Math.max(1, ...data.monthly.map((m) => m.count))
    : 1;

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">Complaint Analytics</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {data && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="card border-primary h-100">
                <div className="card-body">
                  <h6 className="card-subtitle text-muted mb-2">Total Complaints</h6>
                  <h3 className="text-primary mb-0">{data.total}</h3>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-success h-100">
                <div className="card-body">
                  <h6 className="card-subtitle text-muted mb-2">Resolved</h6>
                  <h3 className="text-success mb-0">{data.statusCounts.resolved}</h3>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-warning h-100">
                <div className="card-body">
                  <h6 className="card-subtitle text-muted mb-2">Resolution Rate</h6>
                  <h3 className="text-warning mb-0">{data.resolutionRate}%</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-body">
              <h5 className="card-title mb-3">Complaints by Status</h5>

              <p className="mb-1">Pending ({data.statusCounts.pending})</p>
              <div className="progress mb-3">
                <div
                  className="progress-bar bg-secondary"
                  style={{ width: `${percent(data.statusCounts.pending)}%` }}
                >
                  {percent(data.statusCounts.pending)}%
                </div>
              </div>

              <p className="mb-1">In Progress ({data.statusCounts['in-progress']})</p>
              <div className="progress mb-3">
                <div
                  className="progress-bar bg-warning text-dark"
                  style={{ width: `${percent(data.statusCounts['in-progress'])}%` }}
                >
                  {percent(data.statusCounts['in-progress'])}%
                </div>
              </div>

              <p className="mb-1">Resolved ({data.statusCounts.resolved})</p>
              <div className="progress">
                <div
                  className="progress-bar bg-success"
                  style={{ width: `${percent(data.statusCounts.resolved)}%` }}
                >
                  {percent(data.statusCounts.resolved)}%
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-3">Complaints per Month</h5>

              {data.monthly.length === 0 ? (
                <p className="text-muted mb-0">No data yet.</p>
              ) : (
                data.monthly.map((m) => (
                  <div key={m.label} className="mb-3">
                    <p className="mb-1">{m.label} ({m.count})</p>
                    <div className="progress">
                      <div
                        className="progress-bar bg-primary"
                        style={{ width: `${(m.count / maxMonthly) * 100}%` }}
                      >
                        {m.count}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ComplaintAnalytics;