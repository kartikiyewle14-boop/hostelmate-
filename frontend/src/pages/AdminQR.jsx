import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { getQrCode } from '../services/attendanceService';

function AdminQR() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCode = async () => {
      try {
        const response = await getQrCode();
        setCode(response.data.code);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load QR code');
      }
    };
    fetchCode();
  }, []);

  const scanUrl = `${window.location.origin}/scan?code=${encodeURIComponent(code)}`;

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-2">Attendance QR Code</h2>
      <p className="text-muted">
        Print this QR code and place it at the hostel gate. Students scan it to check in and out.
      </p>

      {error && <div className="alert alert-danger">{error}</div>}

      {code && (
        <div className="card text-center" style={{ maxWidth: '360px' }}>
          <div className="card-body">
            <QRCodeSVG value={scanUrl} size={256} />
            <p className="mt-3 mb-1"><strong>Scan to Check In / Check Out</strong></p>
            <small className="text-muted" style={{ wordBreak: 'break-all' }}>
              {scanUrl}
            </small>
          </div>
        </div>
      )}

      {code && (
        <button className="btn btn-outline-primary mt-3" onClick={() => window.print()}>
          Print
        </button>
      )}
    </div>
  );
}

export default AdminQR;