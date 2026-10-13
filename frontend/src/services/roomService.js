import api from './api';

export const getRooms = () => api.get('/rooms');
export const createRoom = (roomData) => api.post('/rooms', roomData);
export const updateRoom = (id, roomData) => api.put(`/rooms/${id}`, roomData);
export const deleteRoom = (id) => api.delete(`/rooms/${id}`);