import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { checkIn, checkOut, getMyAttendance } from '../services/attendanceService';

function MyAttendance() {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const response = await getMyAttendance();
      setRecords(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load attendance');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleCheckIn = async () => {
    setError('');
    setMessage('');
    try {
      await checkIn();
      setMessage('Checked in successfully');
      fetchRecords();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleCheckOut = async () => {
    setError('');
    setMessage('');
    try {
      await checkOut();
      setMessage('Checked out successfully');
      fetchRecords();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  const formatTime = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">My Attendance</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="mb-4">
        <button className="btn btn-success me-2" onClick={handleCheckIn}>
          Check In
        </button>
        <button className="btn btn-warning" onClick={handleCheckOut}>
          Check Out
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : records.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id}>
                <td>{new Date(r.date).toLocaleDateString()}</td>
                <td>{formatTime(r.checkIn)}</td>
                <td>{formatTime(r.checkOut)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyAttendance;