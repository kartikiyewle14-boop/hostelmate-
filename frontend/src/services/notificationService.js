import api from './api';

export const sendUnpaidReminders = () => api.post('/notifications/unpaid-reminders');