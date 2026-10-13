import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { qrScan } from '../services/attendanceService';

function ScanAttendance() {
  const [searchParams] = useSearchParams();
  const code = searchParams.get('code');

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const formatTime = (dateStr) =>
    new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleConfirm = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await qrScan(code);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '450px' }}>
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">QR Attendance</h2>

      {!code && (
        <div className="alert alert-warning">
          No QR code found in this link. Please scan the QR code at the hostel gate.
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {result && (
        <div className="alert alert-success">
          {result.action === 'checkin' ? (
            <>
              Checked in at <strong>{formatTime(result.record.checkIn)}</strong>
            </>
          ) : (
            <>
              Checked out at <strong>{formatTime(result.record.checkOut)}</strong>
            </>
          )}
        </div>
      )}

      {code && !result && (
        <div className="card">
          <div className="card-body text-center">
            <p>QR code detected. Press the button to record your attendance.</p>
            <button
              className="btn btn-primary w-100"
              onClick={handleConfirm}
              disabled={loading}
            >
              {loading ? 'Please wait...' : 'Confirm'}
            </button>
          </div>
        </div>
      )}

      {result && (
        <Link to="/my-attendance" className="btn btn-outline-primary">
          View My Attendance
        </Link>
      )}
    </div>
  );
}

export default ScanAttendance;