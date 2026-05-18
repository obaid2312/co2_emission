import apiClient from './client';

export const calculateVehicle = (payload) =>
  apiClient.post('/vehicle/calculate', payload).then((r) => r.data);

export const listVehicle = (params) =>
  apiClient.get('/vehicle/all', { params }).then((r) => r.data);
