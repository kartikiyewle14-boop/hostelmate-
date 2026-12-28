import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllComplaints, updateComplaintStatus } from '../services/complaintService';

function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const response = await getAllComplaints();
      setComplaints(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    setError('');
    try {
      await updateComplaintStatus(id, newStatus);
      fetchComplaints();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update status');
    }
  };

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">All Complaints</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th>Student</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Change Status</th>
            </tr>
          </thead>
          <tbody>
            {complaints.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">No complaints found</td>
              </tr>
            ) : (
              complaints.map((c) => (
                <tr key={c._id}>
                  <td>
                    {c.student?.user?.name || 'Unknown'}
                    <br />
                    <small className="text-muted">{c.student?.user?.email || '-'}</small>
                  </td>
                  <td>{c.title}</td>
                  <td>{c.description}</td>
                  <td>{c.status}</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={c.status}
                      onChange={(e) => handleStatusChange(c._id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminComplaints;