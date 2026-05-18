import apiClient from './client';

export const fetchAnalytics = () => apiClient.get('/analytics').then((r) => r.data);
