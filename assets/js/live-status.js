const liveAccessDenied = document.getElementById("live-access-denied");
const liveContent = document.getElementById("live-content");
const liveUpdates = document.getElementById("live-updates");
const refreshLiveBtn = document.getElementById("refresh-live");
const liveMapMeta = document.getElementById("live-map-meta");
const liveCabMeta = document.getElementById("live-cab-meta");
const liveNotifications = document.getElementById("live-notifications");
const refreshLiveNotificationsBtn = document.getElementById("refresh-live-notifications");

let liveMap;
let liveMarkers = [];
let liveLine;
let liveCabMarker;
let animationTimer;

function initLiveMap() {
  liveMap = L.map("live-map").setView([30.3165, 78.0322], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(liveMap);
}

function resetMapLayers() {
  if (!liveMap) return;
  liveMarkers.forEach((m) => liveMap.removeLayer(m));
  liveMarkers = [];
  if (liveLine) {
    liveMap.removeLayer(liveLine);
    liveLine = null;
  }
  if (liveCabMarker) {
    liveMap.removeLayer(liveCabMarker);
    liveCabMarker = null;
  }
  if (animationTimer) {
    clearInterval(animationTimer);
    animationTimer = null;
  }
}

function getLatestAcceptedBooking(bookings) {
  const accepted = bookings.filter((b) => b.status === "accepted");
  if (!accepted.length) return null;
  return accepted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
}

function drawLiveRoute(booking) {
  if (!liveMap || !booking || !booking.pickupCoords || !booking.dropCoords) {
    liveMapMeta.textContent = "No accepted booking route available for live map.";
    liveCabMeta.textContent = "";
    return;
  }

  resetMapLayers();

  const from = booking.pickupCoords;
  const to = booking.dropCoords;

  const m1 = L.marker(from).addTo(liveMap).bindPopup("Pickup Point");
  const m2 = L.marker(to).addTo(liveMap).bindPopup("Drop Point");
  liveMarkers.push(m1, m2);

  liveLine = L.polyline([from, to], { color: "#f43753", weight: 4 }).addTo(liveMap);
  liveMap.fitBounds(liveLine.getBounds(), { padding: [30, 30] });

  liveMapMeta.textContent = `Route Distance: ${booking.distanceKm || "N/A"} km | ETA: ${booking.eta || "N/A"}`;
  animateCabMovement(from, to, booking);
}

function interpolatePoint(from, to, t) {
  const lat = from[0] + (to[0] - from[0]) * t;
  const lng = from[1] + (to[1] - from[1]) * t;
  return [lat, lng];
}

function animateCabMovement(from, to, booking) {
  let progress = 0;
  const step = 0.02;
  liveCabMarker = L.circleMarker(from, {
    radius: 9,
    color: "#0d6efd",
    fillColor: "#0d6efd",
    fillOpacity: 0.9
  }).addTo(liveMap);
  liveCabMarker.bindPopup(`Live Cab: ${booking.vehicleName || "Vehicle"}`);

  liveCabMeta.textContent = `Live Cab Status: Starting from pickup (${booking.pickup}).`;

  animationTimer = setInterval(() => {
    progress += step;
    const point = interpolatePoint(from, to, Math.min(progress, 1));
    liveCabMarker.setLatLng(point);
    const percent = Math.round(Math.min(progress, 1) * 100);
    liveCabMeta.textContent = `Live Cab Progress: ${percent}% | From ${booking.pickup} to ${booking.drop}`;
    if (progress >= 1) {
      clearInterval(animationTimer);
      animationTimer = null;
      liveCabMeta.textContent = `Live Cab Status: Arrived near ${booking.drop}`;
    }
  }, 1200);
}

function getStatusBadge(status) {
  if (status === "accepted") return "<span class='badge text-bg-success'>Accepted</span>";
  if (status === "rejected") return "<span class='badge text-bg-danger'>Rejected</span>";
  return "<span class='badge text-bg-warning'>Pending Approval</span>";
}

function renderLiveNotifications() {
  const session = getSessionUser();
  const notes = getNotificationsForUser(session).slice(0, 10);
  if (!notes.length) {
    liveNotifications.innerHTML = "<p class='small text-secondary mb-0'>No notifications yet.</p>";
    return;
  }
  liveNotifications.innerHTML = notes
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

function renderLiveUpdates() {
  const session = getSessionUser();
  const bookings = getBookings().filter((b) => b.plannerId === session.id);
  const progress = getTripProgress();

  if (!bookings.length) {
    liveUpdates.innerHTML = `
      <div class="col-12">
        <div class="content-card p-4"><p class="mb-0 text-secondary">No bookings yet. Book vehicle first.</p></div>
      </div>
    `;
    liveMapMeta.textContent = "No booking found.";
    return;
  }

  const latestAccepted = getLatestAcceptedBooking(bookings);
  drawLiveRoute(latestAccepted);

  liveUpdates.innerHTML = bookings
    .map((b) => {
      const logs = progress.filter((p) => p.bookingId === b.id);
      const logHtml = logs.length
        ? logs
            .map(
              (l) => `
              <li class="mb-1">
                <strong>Day ${l.dayNumber}:</strong> ${l.status} - ${l.note}
                <span class="text-secondary"> | Location: ${l.liveLocation || "N/A"}</span>
                <span class="text-secondary">(${new Date(l.updatedAt).toLocaleString()})</span>
              </li>
            `
            )
            .join("")
        : "<li class='text-secondary'>No updates yet from cab owner.</li>";

      return `
        <div class="col-12">
          <article class="content-card p-4">
            <h3 class="h5 mb-2">${b.vehicleType} - ${b.vehicleName || b.vehicleModel || "Vehicle"}</h3>
            <p class="mb-1 text-secondary">Owner: ${b.ownerName} | Driver: ${b.driverName || "N/A"}</p>
            <p class="mb-1 text-secondary">Date & Time: ${b.date} ${b.time} | ${getStatusBadge(b.status)}</p>
            <p class="mb-1 text-secondary">Route: ${b.pickup} → ${b.drop}</p>
            <p class="mb-3 text-secondary">Distance: ${b.distanceKm || "N/A"} km | ETA: ${b.eta || "N/A"}</p>
            <ul class="mb-0">${logHtml}</ul>
          </article>
        </div>
      `;
    })
    .join("");
}

function initLivePage() {
  const role = getSessionRole();
  if (role !== "planner") {
    liveAccessDenied.classList.remove("d-none");
    return;
  }

  liveContent.classList.remove("d-none");
  initLiveMap();
  renderLiveUpdates();
  renderLiveNotifications();
  refreshLiveBtn.addEventListener("click", renderLiveUpdates);
  refreshLiveNotificationsBtn.addEventListener("click", renderLiveNotifications);
}

document.addEventListener("DOMContentLoaded", initLivePage);
