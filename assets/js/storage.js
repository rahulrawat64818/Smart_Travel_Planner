const STORAGE_KEYS = {
  USERS: "stp_users",
  SESSION: "stp_session_user",
  CURRENT_TRIP: "stp_current_trip",
  SAVED_TRIPS: "stp_saved_trips",
  FLEET: "stp_fleet",
  BOOKINGS: "stp_bookings",
  TRIP_PROGRESS: "stp_trip_progress",
  NOTIFICATIONS: "stp_notifications"
};

function readStorage(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallbackValue;
    return JSON.parse(raw);
  } catch (error) {
    return fallbackValue;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getUsers() {
  return readStorage(STORAGE_KEYS.USERS, []);
}

function saveUsers(users) {
  writeStorage(STORAGE_KEYS.USERS, users);
}

function getSessionUser() {
  return readStorage(STORAGE_KEYS.SESSION, null);
}

function setSessionUser(user) {
  writeStorage(STORAGE_KEYS.SESSION, user);
}

function clearSessionUser() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

function getCurrentTrip() {
  return readStorage(STORAGE_KEYS.CURRENT_TRIP, null);
}

function setCurrentTrip(trip) {
  writeStorage(STORAGE_KEYS.CURRENT_TRIP, trip);
}

function clearCurrentTrip() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_TRIP);
}

function getSavedTrips() {
  return readStorage(STORAGE_KEYS.SAVED_TRIPS, []);
}

function saveSavedTrips(trips) {
  writeStorage(STORAGE_KEYS.SAVED_TRIPS, trips);
}

function getFleet() {
  return readStorage(STORAGE_KEYS.FLEET, []);
}

function saveFleet(fleet) {
  writeStorage(STORAGE_KEYS.FLEET, fleet);
}

function getBookings() {
  return readStorage(STORAGE_KEYS.BOOKINGS, []);
}

function saveBookings(bookings) {
  writeStorage(STORAGE_KEYS.BOOKINGS, bookings);
}

function getTripProgress() {
  return readStorage(STORAGE_KEYS.TRIP_PROGRESS, []);
}

function saveTripProgress(progress) {
  writeStorage(STORAGE_KEYS.TRIP_PROGRESS, progress);
}

function getSessionRole() {
  const session = getSessionUser();
  return session ? session.role : null;
}

function getNotifications() {
  return readStorage(STORAGE_KEYS.NOTIFICATIONS, []);
}

function saveNotifications(notifications) {
  writeStorage(STORAGE_KEYS.NOTIFICATIONS, notifications);
}

function addNotification(notification) {
  const notifications = getNotifications();
  notifications.unshift({
    id: `note_${Date.now()}`,
    createdAt: new Date().toISOString(),
    readBy: [],
    ...notification
  });
  saveNotifications(notifications.slice(0, 200));
}

function getNotificationsForUser(session) {
  if (!session) return [];
  const notifications = getNotifications();
  return notifications.filter((n) => {
    if (!Array.isArray(n.forUsers)) return true;
    return n.forUsers.includes(session.id) || n.forUsers.includes(session.email) || n.forUsers.includes(session.role);
  });
}

function markNotificationRead(notificationId, userId) {
  const notifications = getNotifications();
  const idx = notifications.findIndex((n) => n.id === notificationId);
  if (idx < 0 || !userId) return;
  const readBy = Array.isArray(notifications[idx].readBy) ? notifications[idx].readBy : [];
  if (!readBy.includes(userId)) {
    readBy.push(userId);
    notifications[idx].readBy = readBy;
    saveNotifications(notifications);
  }
}
