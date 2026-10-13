import api from './api';

export const checkIn = () => api.post('/attendance/checkin');
export const checkOut = () => api.post('/attendance/checkout');
export const getMyAttendance = () => api.get('/attendance/my');
export const getAllAttendance = () => api.get('/attendance');
export const getQrCode = () => api.get('/attendance/qr-code');
export const qrScan = (code) => api.post('/attendance/qr-scan', { code });