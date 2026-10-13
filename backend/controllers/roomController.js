const Room = require('../models/Room');
const createRoom = async (req, res) => {
  try {
    const { roomNumber, floor, type, capacity, monthlyFee } = req.body;

    const roomExists = await Room.findOne({ roomNumber });
    if (roomExists) {
      return res.status(400).json({ message: 'Room number already exists' });
    }

    const room = await Room.create({ roomNumber, floor, type, capacity, monthlyFee });
    res.status(201).json(room);
  } catch (error) {
    // Mongoose validation error (उदा. required field रिकामी)
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ roomNumber: 1 });
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    const { roomNumber, floor, type, capacity, monthlyFee, status } = req.body;

    if (roomNumber) room.roomNumber = roomNumber;
    if (floor !== undefined) room.floor = floor;
    if (type) room.type = type;
    if (capacity !== undefined) room.capacity = capacity;
    if (monthlyFee !== undefined) room.monthlyFee = monthlyFee;
    if (status) room.status = status;

    const updatedRoom = await room.save();
    res.status(200).json(updatedRoom);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    await room.deleteOne();
    res.status(200).json({ message: 'Room deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRoom, getRooms, updateRoom, deleteRoom };