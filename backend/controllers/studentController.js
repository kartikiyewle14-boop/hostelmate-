const Student = require('../models/Student');
const Room = require('../models/Room');
const createProfile = async (req, res) => {
  try {
    const { phone, course } = req.body;

    const existingProfile = await Student.findOne({ user: req.user._id });
    if (existingProfile) {
      return res.status(400).json({ message: 'Profile already exists' });
    }

    const student = await Student.create({
      user: req.user._id,
      phone,
      course,
    });

    res.status(201).json(student);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

const getMyProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id })
      .populate('user', 'name email')
      .populate('room', 'roomNumber type monthlyFee status');

    if (!student) {
      return res.status(404).json({ message: 'Profile not found. Please create one.' });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .populate('user', 'name email')
      .populate('room', 'roomNumber type');

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const allocateRoom = async (req, res) => {
  try {
    const { roomId } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (student.room) {
      return res.status(400).json({ message: 'Student already has a room allocated' });
    }

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    if (room.occupiedCount >= room.capacity) {
      return res.status(400).json({ message: 'Room is full' });
    }

    student.room = room._id;
    await student.save();

    room.occupiedCount += 1;
    if (room.occupiedCount >= room.capacity) {
      room.status = 'full';
    }
    await room.save();

    res.status(200).json({ message: 'Room allocated successfully', student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyRoomDetails = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate('room');

    if (!student) {
      return res.status(404).json({ message: 'Student profile not found' });
    }

    if (!student.room) {
      return res.status(200).json({ student, room: null, roommates: [] });
    }

    const roommates = await Student.find({
      room: student.room._id,
      _id: { $ne: student._id },
    })
      .populate('user', 'name email')
      .select('user course');

    res.status(200).json({ student, room: student.room, roommates });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProfile,
  getMyProfile,
  getAllStudents,
  allocateRoom,
  getMyRoomDetails,
};