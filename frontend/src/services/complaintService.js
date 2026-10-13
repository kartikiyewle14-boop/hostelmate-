import api from './api';

export const createComplaint = (data) => api.post('/complaints', data);
export const getMyComplaints = () => api.get('/complaints/my');
export const getAllComplaints = () => api.get('/complaints');
export const updateComplaintStatus = (id, status) =>
  api.put(`/complaints/${id}/status`, { status });