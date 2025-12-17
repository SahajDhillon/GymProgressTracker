const BASE_STORAGE_KEY = 'gym-measurements';
const USERS_KEY = 'gym-users';
const LAST_USER_KEY = 'gym-last-user';

const getKeyForUser = (userId) => {
  const safeId = userId || 'default';
  return `${BASE_STORAGE_KEY}-${safeId}`;
};

export const getUsers = () => {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getLastUser = () => {
  return localStorage.getItem(LAST_USER_KEY);
};

export const setLastUser = (userId) => {
  if (userId) {
    localStorage.setItem(LAST_USER_KEY, userId);
  }
};

export const getMeasurements = (userId) => {
  const key = getKeyForUser(userId);
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const saveMeasurement = (userId, measurement) => {
  const key = getKeyForUser(userId);
  const measurements = getMeasurements(userId);
  measurements.push(measurement);
  measurements.sort((a, b) => new Date(a.date) - new Date(b.date));
  localStorage.setItem(key, JSON.stringify(measurements));
  return measurements;
};

export const overwriteMeasurements = (userId, measurements) => {
  const key = getKeyForUser(userId);
  localStorage.setItem(key, JSON.stringify(measurements));
};

export const deleteMeasurement = (userId, date) => {
  const measurements = getMeasurements(userId);
  const filtered = measurements.filter(m => m.date !== date);
  overwriteMeasurements(userId, filtered);
  return filtered;
};

export const getLatestMeasurement = (userId) => {
  const measurements = getMeasurements(userId);
  return measurements.length > 0 ? measurements[measurements.length - 1] : null;
};

export const getPreviousMeasurement = (userId, currentDate) => {
  const measurements = getMeasurements(userId);
  const sorted = [...measurements].sort((a, b) => new Date(a.date) - new Date(b.date));
  const currentIndex = sorted.findIndex(m => m.date === currentDate);
  return currentIndex > 0 ? sorted[currentIndex - 1] : null;
};
