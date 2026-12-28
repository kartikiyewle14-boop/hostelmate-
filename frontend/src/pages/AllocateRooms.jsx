import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllStudents, allocateRoom } from '../services/studentService';
import { getRooms } from '../services/roomService';

function AllocateRooms() {
  const [students, setStudents] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [selectedRooms, setSelectedRooms] = useState({});
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [studentsRes, roomsRes] = await Promise.all([getAllStudents(), getRooms()]);
      setStudents(studentsRes.data);
      setRooms(roomsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ज्या rooms मध्ये जागा शिल्लक आहे तेच दाखवायचे
  const availableRooms = rooms.filter(
    (r) => r.status === 'available' && r.occupiedCount < r.capacity
  );

  const handleSelect = (studentId, roomId) => {
    setSelectedRooms({ ...selectedRooms, [studentId]: roomId });
  };

  const handleAllocate = async (studentId) => {
    const roomId = selectedRooms[studentId];
    if (!roomId) {
      setError('Please select a room first');
      return;
    }

    setError('');
    setMessage('');

    try {
      await allocateRoom(studentId, roomId);
      setMessage('Room allocated successfully');
      setSelectedRooms((prev) => ({ ...prev, [studentId]: '' }));
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not allocate room');
    }
  };

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">Room Allocation</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Current Room</th>
              <th>Allocate Room</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">No students found</td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s._id}>
                  <td>
                    {s.user?.name || 'Unknown'}
                    <br />
                    <small className="text-muted">{s.user?.email || '-'}</small>
                  </td>
                  <td>{s.course}</td>
                  <td>
                    {s.room ? (
                      <span className="badge bg-success">
                        Room {s.room.roomNumber} ({s.room.type})
                      </span>
                    ) : (
                      <span className="badge bg-secondary">Not allocated</span>
                    )}
                  </td>
                  <td>
                    {s.room ? (
                      '-'
                    ) : (
                      <div className="d-flex gap-2">
                        <select
                          className="form-select form-select-sm"
                          value={selectedRooms[s._id] || ''}
                          onChange={(e) => handleSelect(s._id, e.target.value)}
                        >
                          <option value="">Select room</option>
                          {availableRooms.map((r) => (
                            <option key={r._id} value={r._id}>
                              Room {r.roomNumber} ({r.occupiedCount}/{r.capacity})
                            </option>
                          ))}
                        </select>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => handleAllocate(s._id)}
                        >
                          Allocate
                        </button>
                      </div>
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

export default AllocateRooms;