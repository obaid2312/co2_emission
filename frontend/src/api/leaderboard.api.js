import apiClient from './client';

export const fetchLeaderboard = (params) =>
  apiClient.get('/leaderboard', { params }).then((r) => r.data);
