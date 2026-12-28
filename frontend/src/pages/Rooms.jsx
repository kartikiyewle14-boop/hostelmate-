import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getRooms, createRoom, updateRoom, deleteRoom } from '../services/roomService';

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const emptyForm = { roomNumber: '', floor: '', type: 'single', capacity: '', monthlyFee: '' };
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const response = await getRooms();
      setRooms(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load rooms');
    } finally {
      setLoading(false);
    }
  };

  // पान उघडल्याबरोबर rooms ची यादी आणा
  useEffect(() => {
    fetchRooms();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const payload = {
      ...formData,
      roomNumber: formData.roomNumber.trim(),
      floor: Number(formData.floor),
      capacity: Number(formData.capacity),
      monthlyFee: Number(formData.monthlyFee),
    };

    try {
      if (editingId) {
        await updateRoom(editingId, payload);
      } else {
        await createRoom(payload);
      }
      setFormData(emptyForm);
      setEditingId(null);
      fetchRooms(); // यादी पुन्हा ताजी करा
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleEdit = (room) => {
    setError('');
    setFormData({
      roomNumber: room.roomNumber,
      floor: room.floor,
      type: room.type,
      capacity: room.capacity,
      monthlyFee: room.monthlyFee,
    });
    setEditingId(room._id);
  };

  const handleCancelEdit = () => {
    setError('');
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this room?')) return;
    setError('');

    try {
      await deleteRoom(id);
      fetchRooms();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete room');
    }
  };

  return (
    <div className="container mt-5">
      <Link to="/dashboard" className="btn btn-link ps-0">&larr; Back to Dashboard</Link>
      <h2 className="mb-4">Room Management</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Form: नवीन Room बनवणे किंवा Edit करणे */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">{editingId ? 'Edit Room' : 'Add New Room'}</h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-2">
                <label className="form-label">Room No.</label>
                <input
                  type="text"
                  name="roomNumber"
                  className="form-control"
                  value={formData.roomNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2">
                <label className="form-label">Floor</label>
                <input
                  type="number"
                  name="floor"
                  className="form-control"
                  min="0"
                  value={formData.floor}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2">
                <label className="form-label">Type</label>
                <select
                  name="type"
                  className="form-select"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="single">Single</option>
                  <option value="double">Double</option>
                  <option value="triple">Triple</option>
                </select>
              </div>

              <div className="col-md-2">
                <label className="form-label">Capacity</label>
                <input
                  type="number"
                  name="capacity"
                  className="form-control"
                  min="1"
                  value={formData.capacity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2">
                <label className="form-label">Fee (₹)</label>
                <input
                  type="number"
                  name="monthlyFee"
                  className="form-control"
                  min="0"
                  value={formData.monthlyFee}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2 d-flex align-items-end gap-2">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Add'}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Rooms ची यादी */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th>Room No.</th>
              <th>Floor</th>
              <th>Type</th>
              <th>Capacity</th>
              <th>Occupied</th>
              <th>Fee</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">No rooms found</td>
              </tr>
            ) : (
              rooms.map((room) => (
                <tr key={room._id}>
                  <td>{room.roomNumber}</td>
                  <td>{room.floor}</td>
                  <td>{room.type}</td>
                  <td>{room.capacity}</td>
                  <td>{room.occupiedCount}</td>
                  <td>₹{room.monthlyFee}</td>
                  <td>{room.status}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleEdit(room)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(room._id)}
                    >
                      Delete
                    </button>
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

export default Rooms;