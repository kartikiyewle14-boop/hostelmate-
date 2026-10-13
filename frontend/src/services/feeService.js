import api from './api';

export const createFee = (data) => api.post('/fees', data);
export const getMyFees = () => api.get('/fees/my');
export const getAllFees = () => api.get('/fees');
export const markAsPaid = (id) => api.put(`/fees/${id}/pay`);
export const downloadReceipt = (id) =>
  api.get(`/fees/${id}/receipt`, { responseType: 'blob' });