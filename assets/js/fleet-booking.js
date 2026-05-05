const fleetAccessDenied = document.getElementById("fleet-access-denied");
const fleetContent = document.getElementById("fleet-content");
const fleetList = document.getElementById("fleet-list");
const fleetMapList = document.getElementById("fleet-map-list");
const vehicleNameSelect = document.getElementById("vehicle-name-select");
const vehiclePlaceSelect = document.getElementById("vehicle-place-select");
const fleetSelect = document.getElementById("fleet-select");
const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");
const routeMetrics = document.getElementById("route-metrics");
const fleetTypeSummary = document.getElementById("fleet-type-summary");
const travellerListSummary = document.getElementById("traveller-list-summary");
const pickupPoint = document.getElementById("pickup-point");
const dropPoint = document.getElementById("drop-point");
const fleetNotifications = document.getElementById("fleet-notifications");
const refreshFleetNotificationsBtn = document.getElementById("refresh-fleet-notifications");

let map;
let pickupMarker;
let dropMarker;
let routeLine;

function ensureFleetSeed() {
  const existing = getFleet();
  if (existing.length) return existing;
  saveFleet(DEFAULT_FLEET);
  return DEFAULT_FLEET;
}

function setBookingMessage(text, type) {
  bookingMessage.className = `small mt-3 text-${type}`;
  bookingMessage.textContent = text;
}

function normalizePlaceKey(input) {
  return String(input || "").trim().toLowerCase();
}

function getCoordsFromPlace(place) {
  const key = normalizePlaceKey(place);
  return PLACE_COORDS[key] || null;
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function estimateEta(distanceKm) {
  const avgSpeedKmH = 35;
  const hours = distanceKm / avgSpeedKmH;
  const totalMinutes = Math.max(5, Math.round(hours * 60));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function initMap() {
  map = L.map("osm-map").setView([30.3165, 78.0322], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
}

function updateRouteMap() {
  if (!map) return;

  const from = getCoordsFromPlace(pickupPoint.value);
  const to = getCoordsFromPlace(dropPoint.value);

  if (!from || !to) {
    routeMetrics.textContent = "Tip: Use supported places (Dehradun, Rishikesh, Haridwar, Nainital, Mussoorie, Auli, Goa, Delhi, Jaipur, Manali, Dubai, Bangkok).";
    return;
  }

  if (pickupMarker) map.removeLayer(pickupMarker);
  if (dropMarker) map.removeLayer(dropMarker);
  if (routeLine) map.removeLayer(routeLine);

  pickupMarker = L.marker(from).addTo(map).bindPopup("Pickup Point");
  dropMarker = L.marker(to).addTo(map).bindPopup("Drop Point");
  routeLine = L.polyline([from, to], { color: "#f43753", weight: 4 }).addTo(map);
  map.fitBounds(routeLine.getBounds(), { padding: [30, 30] });

  const distance = haversineKm(from[0], from[1], to[0], to[1]);
  const eta = estimateEta(distance);
  routeMetrics.textContent = `Approx Route Distance: ${distance.toFixed(1)} km | Estimated ETA: ${eta}`;
}

function getFilteredFleet() {
  const selectedName = vehicleNameSelect.value;
  const selectedPlace = vehiclePlaceSelect.value;
  return getFleet().filter((item) => {
    const byName = !selectedName || (item.vehicleName || item.model) === selectedName;
    const byPlace = !selectedPlace || item.location === selectedPlace;
    return byName && byPlace;
  });
}

function renderFilterOptions(fleet) {
  const names = [...new Set(fleet.map((f) => f.vehicleName || f.model).filter(Boolean))];
  const places = [...new Set(fleet.map((f) => f.location))];

  vehicleNameSelect.innerHTML = `<option value="">All Vehicles</option>${names.map((n) => `<option value="${n}">${n}</option>`).join("")}`;
  vehiclePlaceSelect.innerHTML = `<option value="">All Places</option>${places.map((p) => `<option value="${p}">${p}</option>`).join("")}`;
}

function renderFleetSelect(fleet) {
  const available = fleet.filter((item) => item.availability === "available");
  fleetSelect.innerHTML = available
    .map((item) => `<option value="${item.id}">${item.type} - ${item.vehicleName || item.model} (${item.location})</option>`)
    .join("");
}

function renderFleetCards(fleet) {
  fleetList.innerHTML = fleet
    .map((item) => {
      const image = item.photoDataUrl
        ? `<img src="${item.photoDataUrl}" class="w-100 rounded mb-3" style="max-height:180px;object-fit:cover;" alt="vehicle">`
        : "";

      return `
      <div class="col-md-6 col-xl-4">
        <article class="content-card p-4 h-100">
          ${image}
          <h3 class="h6 mb-2">${item.type}: ${item.vehicleName || item.model}</h3>
          <p class="mb-1 text-secondary">Vehicle No: ${item.vehicleNo || "N/A"}</p>
          <p class="mb-1 text-secondary">Owner: ${item.ownerName}</p>
          <p class="mb-1 text-secondary">Driver: ${item.driverName || "N/A"}</p>
          <p class="mb-1 text-secondary">License: ${item.licenseNo || "N/A"}</p>
          <p class="mb-1 text-secondary">Seats: ${item.seats}</p>
          <p class="mb-1 text-secondary">Location: ${item.location}</p>
          <p class="mb-1 text-secondary">Status: <strong>${item.availability}</strong></p>
          <p class="mb-0 fw-medium">Rate/Day: INR ${Number(item.ratePerDay).toLocaleString("en-IN")}</p>
        </article>
      </div>
    `;
    })
    .join("");

  fleetMapList.innerHTML = fleet
    .map(
      (item) => `
      <div class="col-md-6 col-xl-4">
        <article class="content-card p-3 h-100 border-start border-4 border-info">
          <p class="mb-1 fw-medium">${item.mapLabel}</p>
          <p class="mb-0 small text-secondary">${item.vehicleName || item.model} (${item.type}) | ${item.location}</p>
        </article>
      </div>
    `
    )
    .join("");
}

function refreshFleetUI() {
  const filtered = getFilteredFleet();
  renderFleetCards(filtered);
  renderFleetSelect(filtered);
}

function renderFleetNotifications() {
  const session = getSessionUser();
  const notes = getNotificationsForUser(session).slice(0, 8);
  if (!notes.length) {
    fleetNotifications.innerHTML = "<p class='small text-secondary mb-0'>No notifications yet.</p>";
    return;
  }

  fleetNotifications.innerHTML = notes
    .map(
      (n) => `
      <div class="border rounded p-2 mb-2">
        <p class="mb-1 fw-medium">${n.title || "Update"}</p>
        <p class="mb-1 small text-secondary">${n.message || ""}</p>
        <p class="mb-0 small text-secondary">${new Date(n.createdAt).toLocaleString()}</p>
      </div>
    `
    )
    .join("");
}

function renderOverview(fleet) {
  const typeCounts = fleet.reduce(
    (acc, item) => {
      const key = String(item.type || "Other").toLowerCase();
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    },
    {}
  );

  const users = getUsers().filter((u) => u.role === "planner");

  fleetTypeSummary.innerHTML = `
    <p class="mb-1"><strong>Cabs:</strong> ${typeCounts.cab || 0}</p>
    <p class="mb-1"><strong>Cars:</strong> ${typeCounts.car || 0}</p>
    <p class="mb-1"><strong>Buses:</strong> ${typeCounts.bus || 0}</p>
    <p class="mb-0 text-secondary">Available vehicles: ${fleet.filter((f) => f.availability === "available").length}</p>
  `;

  travellerListSummary.innerHTML = `
    <p class="mb-1"><strong>Travellers/Organizers:</strong> ${users.length}</p>
    <p class="mb-0 text-secondary">${users.slice(0, 6).map((u) => u.name).join(", ") || "No planner users yet"}</p>
  `;
}

function createBooking(event) {
  event.preventDefault();

  const session = getSessionUser();
  const trip = getCurrentTrip();
  const fleetId = fleetSelect.value;
  const date = document.getElementById("booking-date").value;
  const time = document.getElementById("booking-time").value;
  const pickup = pickupPoint.value.trim();
  const drop = dropPoint.value.trim();

  if (!trip) {
    setBookingMessage("Please create trip plan first.", "danger");
    return;
  }

  if (!fleetId || !date || !time || !pickup || !drop) {
    setBookingMessage("Please fill all booking fields.", "danger");
    return;
  }

  const from = getCoordsFromPlace(pickup);
  const to = getCoordsFromPlace(drop);
  if (!from || !to) {
    setBookingMessage("Pickup/Drop place not supported for map tracking yet.", "danger");
    return;
  }

  const fleet = ensureFleetSeed();
  const selectedFleet = fleet.find((f) => f.id === fleetId);
  if (!selectedFleet || selectedFleet.availability !== "available") {
    setBookingMessage("Selected vehicle is not available.", "danger");
    return;
  }

  const distanceKm = haversineKm(from[0], from[1], to[0], to[1]);
  const eta = estimateEta(distanceKm);

  const bookings = getBookings();

  const booking = {
    id: `booking_${Date.now()}`,
    tripId: trip.id,
    plannerId: session.id,
    plannerName: session.name,
    destinationName: trip.destinationName,
    days: trip.days,
    fleetId: selectedFleet.id,
    vehicleType: selectedFleet.type,
    vehicleName: selectedFleet.vehicleName || selectedFleet.model,
    vehicleNo: selectedFleet.vehicleNo,
    ownerEmail: selectedFleet.ownerEmail,
    ownerName: selectedFleet.ownerName,
    driverName: selectedFleet.driverName,
    date,
    time,
    pickup,
    drop,
    pickupCoords: from,
    dropCoords: to,
    distanceKm: Number(distanceKm.toFixed(1)),
    eta,
    liveStatus: "Pending owner approval",
    status: "pending",
    createdAt: new Date().toISOString()
  };

  bookings.unshift(booking);
  saveBookings(bookings);
  addNotification({
    type: "booking_created",
    title: "Booking Request Sent",
    message: `${session.name} requested ${booking.vehicleName} on ${date} at ${time}.`,
    bookingId: booking.id,
    forUsers: [session.id, booking.ownerEmail, "planner", "cab_owner"]
  });

  setBookingMessage("Booking request sent to owner. Waiting for owner approval.", "success");
  bookingForm.reset();
  refreshFleetUI();
  renderFleetNotifications();
}

function initFleetPage() {
  const role = getSessionRole();
  if (role !== "planner") {
    fleetAccessDenied.classList.remove("d-none");
    return;
  }

  fleetContent.classList.remove("d-none");
  const fleet = ensureFleetSeed();
  renderFilterOptions(fleet);
  renderOverview(fleet);
  refreshFleetUI();
  initMap();

  vehicleNameSelect.addEventListener("change", refreshFleetUI);
  vehiclePlaceSelect.addEventListener("change", refreshFleetUI);
  bookingForm.addEventListener("submit", createBooking);
  pickupPoint.addEventListener("change", updateRouteMap);
  dropPoint.addEventListener("change", updateRouteMap);
  refreshFleetNotificationsBtn.addEventListener("click", renderFleetNotifications);
  renderFleetNotifications();
}

document.addEventListener("DOMContentLoaded", initFleetPage);
