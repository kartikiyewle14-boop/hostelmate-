import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createComplaint, getMyComplaints } from '../services/complaintService';

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({ title: '', description: '' });

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const response = await getMyComplaints();
      setComplaints(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load complaints');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await createComplaint(formData);
      setFormData({ title: '', description: '' });
      setSuccess('Complaint submitted successfully');
      fetchComplaints();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  const statusBadge = (status) => {
    if (status === 'resolved') return 'bg-success';
    if (status === 'in-progress') return 'bg-warning text-dark';
    return 'bg-secondary';
  };

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">My Complaints</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Submit a New Complaint</h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                className="form-control"
                rows="3"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
          </form>
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : complaints.length === 0 ? (
        <p>You haven't submitted any complaints yet.</p>
      ) : (
        <div className="list-group">
          {complaints.map((c) => (
            <div key={c._id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start">
                <h6 className="mb-1">{c.title}</h6>
                <span className={`badge ${statusBadge(c.status)}`}>{c.status}</span>
              </div>
              <p className="mb-1">{c.description}</p>
              <small className="text-muted">
                {new Date(c.createdAt).toLocaleDateString()}
              </small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyComplaints;