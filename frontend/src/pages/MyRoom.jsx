import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyRoomDetails, createProfile } from '../services/studentService';

function MyRoom() {
  const [data, setData] = useState(null);
  const [needsProfile, setNeedsProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ phone: '', course: '' });

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      setLoading(true);
      const response = await getMyRoomDetails();
      setData(response.data);
      setNeedsProfile(false);
    } catch (err) {
    
      if (err.response?.status === 404) {
        setNeedsProfile(true);
      } else {
        setError(err.response?.data?.message || 'Could not load details');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createProfile(formData);
      fetchDetails();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create profile');
    }
  };

  if (loading) {
    return <div className="container mt-5"><p>Loading...</p></div>;
  }

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">My Room</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {needsProfile ? (
        <div className="card" style={{ maxWidth: '450px' }}>
          <div className="card-body">
            <h5 className="card-title">Complete Your Profile</h5>
            <p className="text-muted">
              Please add your details first. Then the admin can allocate a room to you.
            </p>
            <form onSubmit={handleProfileSubmit}>
              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Course</label>
                <input
                  type="text"
                  name="course"
                  className="form-control"
                  value={formData.course}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">Save Profile</button>
            </form>
          </div>
        </div>
      ) : data && (
        <>
          <div className="card mb-4">
            <div className="card-body">
              <h5 className="card-title">My Details</h5>
              <p className="mb-1"><strong>Phone:</strong> {data.student.phone}</p>
              <p className="mb-0"><strong>Course:</strong> {data.student.course}</p>
            </div>
          </div>

          {!data.room ? (
            <div className="alert alert-info">
              A room has not been allocated to you yet. Please wait for the admin.
            </div>
          ) : (
            <>
              <div className="card mb-4">
                <div className="card-body">
                  <h5 className="card-title">Room {data.room.roomNumber}</h5>
                  <p className="mb-1"><strong>Floor:</strong> {data.room.floor}</p>
                  <p className="mb-1"><strong>Type:</strong> {data.room.type}</p>
                  <p className="mb-1">
                    <strong>Occupancy:</strong> {data.room.occupiedCount} / {data.room.capacity}
                  </p>
                  <p className="mb-0"><strong>Monthly Fee:</strong> ₹{data.room.monthlyFee}</p>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Roommates</h5>
                  {data.roommates.length === 0 ? (
                    <p className="text-muted mb-0">No roommates yet.</p>
                  ) : (
                    <ul className="list-group list-group-flush">
                      {data.roommates.map((r) => (
                        <li key={r._id} className="list-group-item">
                          {r.user?.name}
                          <br />
                          <small className="text-muted">
                            {r.user?.email} | {r.course}
                          </small>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default MyRoom;