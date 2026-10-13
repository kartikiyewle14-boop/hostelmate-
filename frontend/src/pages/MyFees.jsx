import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyFees, downloadReceipt } from '../services/feeService';

function MyFees() {
  const [fees, setFees] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFees();
  }, []);

  const fetchFees = async () => {
    try {
      setLoading(true);
      const response = await getMyFees();
      setFees(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load fees');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (id) => {
    setError('');
    try {
      const response = await downloadReceipt(id);
      const url = window.URL.createObjectURL(
        new Blob([response.data], { type: 'application/pdf' })
      );
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `receipt-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Could not download receipt');
    }
  };

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">My Fees</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p>Loading...</p>
      ) : fees.length === 0 ? (
        <p>No fee records found.</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Paid On</th>
              <th>Receipt</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((fee) => (
              <tr key={fee._id}>
                <td>{fee.month}</td>
                <td>₹{fee.amount}</td>
                <td>
                  <span className={`badge ${fee.status === 'paid' ? 'bg-success' : 'bg-danger'}`}>
                    {fee.status}
                  </span>
                </td>
                <td>{fee.paidOn ? new Date(fee.paidOn).toLocaleDateString() : '-'}</td>
                <td>
                  {fee.status === 'paid' ? (
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => handleDownload(fee._id)}
                    >
                      Download PDF
                    </button>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyFees;