import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getDashboardStats } from '../services/dashboardService';
import { sendUnpaidReminders } from '../services/notificationService';

function StatCard({ title, value, color }) {
  return (
    <div className="col-md-4 col-sm-6">
      <div className={`card border-${color} h-100`}>
        <div className="card-body">
          <h6 className="card-subtitle text-muted mb-2">{title}</h6>
          <h3 className={`card-title text-${color} mb-0`}>{value}</h3>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load statistics');
    }
  };

  const handleSendReminders = async () => {
    if (!window.confirm('Send reminder emails to all students with unpaid fees?')) return;

    setError('');
    setMessage('');
    setSending(true);

    try {
      const response = await sendUnpaidReminders();
      const { studentsWithDues, sent, failed } = response.data;
      setMessage(
        `Students with dues: ${studentsWithDues}. Emails sent: ${sent}. Failed: ${failed}.`
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Could not send reminders');
    } finally {
      setSending(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container mt-5">
      <h2>Welcome, {user?.name}!</h2>
      <p>Role: {user?.role}</p>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      {user?.role === 'admin' && stats && (
        <div className="row g-3 mb-4">
          <StatCard title="Total Rooms" value={stats.rooms.total} color="primary" />
          <StatCard title="Full Rooms" value={stats.rooms.full} color="danger" />
          <StatCard
            title="Beds Occupied"
            value={`${stats.rooms.occupiedBeds} / ${stats.rooms.totalBeds}`}
            color="success"
          />
          <StatCard title="Total Students" value={stats.students} color="primary" />
          <StatCard title="Pending Complaints" value={stats.complaints.pending} color="warning" />
          <StatCard title="Unpaid Fees" value={stats.dues.unpaidCount} color="danger" />
          <StatCard title="Total Dues" value={`₹${stats.dues.unpaidAmount}`} color="danger" />
        </div>
      )}

      <div className="mb-3 d-flex flex-wrap gap-2">
        {user?.role === 'admin' && (
          <>
            <Link to="/rooms" className="btn btn-primary">Manage Rooms</Link>
            <Link to="/allocate-rooms" className="btn btn-primary">Allocate Rooms</Link>
            <Link to="/admin-complaints" className="btn btn-primary">View Complaints</Link>
            <Link to="/complaint-analytics" className="btn btn-primary">Complaint Analytics</Link>
            <Link to="/admin-fees" className="btn btn-primary">Manage Fees</Link>
            <Link to="/admin-attendance" className="btn btn-primary">View Attendance</Link>
            <Link to="/attendance-qr" className="btn btn-primary">Attendance QR</Link>
            <button
              className="btn btn-warning"
              onClick={handleSendReminders}
              disabled={sending}
            >
              {sending ? 'Sending...' : 'Send Fee Reminders'}
            </button>
          </>
        )}

        {user?.role === 'student' && (
          <>
            <Link to="/my-room" className="btn btn-primary">My Room</Link>
            <Link to="/my-complaints" className="btn btn-primary">My Complaints</Link>
            <Link to="/my-fees" className="btn btn-primary">My Fees</Link>
            <Link to="/my-attendance" className="btn btn-primary">My Attendance</Link>
          </>
        )}
      </div>

      <button className="btn btn-outline-danger" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;