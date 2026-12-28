import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllFees, createFee, markAsPaid } from '../services/feeService';
import { getAllStudents } from '../services/studentService';

function AdminFees() {
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const emptyForm = { studentId: '', month: '', amount: '' };
  const [formData, setFormData] = useState(emptyForm);

  const fetchFees = async () => {
    try {
      setLoading(true);
      const response = await getAllFees();
      setFees(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load fees');
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load students');
    }
  };

  useEffect(() => {
    fetchFees();
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await createFee(formData);
      setFormData(emptyForm);
      fetchFees();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleMarkPaid = async (id) => {
    setError('');
    try {
      await markAsPaid(id);
      fetchFees();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update payment');
    }
  };

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">Fee Management</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Generate New Bill</h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Student</label>
                <select
                  name="studentId"
                  className="form-select"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select student</option>
                  {students.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.user?.name} ({s.user?.email})
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label">Month</label>
                <input
                  type="text"
                  name="month"
                  className="form-control"
                  placeholder="October 2026"
                  value={formData.month}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  className="form-control"
                  min="0"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button type="submit" className="btn btn-primary w-100">Generate</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th>Student</th>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {fees.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">No fee records found</td>
              </tr>
            ) : (
              fees.map((fee) => (
                <tr key={fee._id}>
                  <td>{fee.student?.user?.name || 'Unknown'}</td>
                  <td>{fee.month}</td>
                  <td>₹{fee.amount}</td>
                  <td>
                    <span className={`badge ${fee.status === 'paid' ? 'bg-success' : 'bg-danger'}`}>
                      {fee.status}
                    </span>
                  </td>
                  <td>
                    {fee.status === 'unpaid' && (
                      <button
                        className="btn btn-sm btn-outline-success"
                        onClick={() => handleMarkPaid(fee._id)}
                      >
                        Mark as Paid
                      </button>
                    )}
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

export default AdminFees;