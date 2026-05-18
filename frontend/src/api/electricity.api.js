import apiClient from './client';

export const calculateElectricity = (payload) =>
  apiClient.post('/electricity/calculate', payload).then((r) => r.data);

export const listElectricity = (params) =>
  apiClient.get('/electricity/all', { params }).then((r) => r.data);
