import api from './api';

export const getAllStudents = () => api.get('/students');
export const createProfile = (data) => api.post('/students/profile', data);
export const getMyProfile = () => api.get('/students/profile');
export const getMyRoomDetails = () => api.get('/students/my-room');
export const allocateRoom = (studentId, roomId) =>
  api.put(`/students/${studentId}/allocate-room`, { roomId });