const ownerAccessDenied = document.getElementById("owner-access-denied");
const ownerContent = document.getElementById("owner-content");
const ownerBookings = document.getElementById("owner-bookings");
const ownerFleetList = document.getElementById("owner-fleet-list");
const ownerVehicleForm = document.getElementById("owner-vehicle-form");
const ownerVehicleMessage = document.getElementById("owner-vehicle-message");
const vehiclePhotoFile = document.getElementById("vehicle-photo-file");
const ownerPhotoPreview = document.getElementById("owner-photo-preview");
const ownerCameraPreview = document.getElementById("owner-camera-preview");
const startCameraBtn = document.getElementById("start-camera-btn");
const capturePhotoBtn = document.getElementById("capture-photo-btn");
const ownerNotifications = document.getElementById("owner-notifications");
const refreshOwnerNotificationsBtn = document.getElementById("refresh-owner-notifications");

let cameraStream = null;
let capturedPhotoDataUrl = "";

function setOwnerMessage(text, type) {
  ownerVehicleMessage.className = `small mt-3 text-${type}`;
  ownerVehicleMessage.textContent = text;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function startCamera() {
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: true });
    ownerCameraPreview.srcObject = cameraStream;
    ownerCameraPreview.classList.remove("d-none");
    setOwnerMessage("Camera opened. Click 'Capture Photo from Camera'.", "info");
  } catch (error) {
    setOwnerMessage("Camera access denied/unavailable.", "danger");
  }
}

function capturePhotoFromCamera() {
  if (!cameraStream) {
    setOwnerMessage("Please open camera first.", "warning");
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.width = ownerCameraPreview.videoWidth || 640;
  canvas.height = ownerCameraPreview.videoHeight || 360;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(ownerCameraPreview, 0, 0, canvas.width, canvas.height);
  capturedPhotoDataUrl = canvas.toDataURL("image/jpeg", 0.9);

  ownerPhotoPreview.src = capturedPhotoDataUrl;
  ownerPhotoPreview.classList.remove("d-none");
  setOwnerMessage("Photo captured from camera.", "success");
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }
}

function renderOwnerFleet() {
  const session = getSessionUser();
  const fleet = getFleet().filter((item) => item.ownerEmail === session.email);

  if (!fleet.length) {
    ownerFleetList.innerHTML = `
      <div class="col-12"><div class="content-card p-4"><p class="mb-0 text-secondary">No vehicles added yet.</p></div></div>
    `;
    return;
  }

  ownerFleetList.innerHTML = fleet
    .map((item) => {
      const image = item.photoDataUrl
        ? `<img src="${item.photoDataUrl}" class="w-100 rounded mb-3" style="max-height:180px;object-fit:cover;" alt="vehicle">`
        : "";

      return `
      <div class="col-md-6 col-xl-4">
        <article class="content-card p-4 h-100">
          ${image}
          <h3 class="h6 mb-2">${item.type} - ${item.vehicleName}</h3>
          <p class="mb-1 small text-secondary">Vehicle No: ${item.vehicleNo}</p>
          <p class="mb-1 small text-secondary">Driver: ${item.driverName}</p>
          <p class="mb-1 small text-secondary">License: ${item.licenseNo}</p>
          <p class="mb-1 small text-secondary">Rate: INR ${Number(item.ratePerDay).toLocaleString("en-IN")}/day</p>
          <p class="mb-2 small text-secondary">Status: <strong>${item.availability}</strong></p>
          <select class="form-select form-select-sm mb-2" id="avail-${item.id}">
            <option value="available" ${item.availability === "available" ? "selected" : ""}>Available</option>
            <option value="booked" ${item.availability === "booked" ? "selected" : ""}>Booked</option>
            <option value="on_trip" ${item.availability === "on_trip" ? "selected" : ""}>On Trip</option>
            <option value="maintenance" ${item.availability === "maintenance" ? "selected" : ""}>Maintenance</option>
          </select>
          <button class="btn btn-sm btn-outline-primary" onclick="updateFleetAvailability('${item.id}')">Update Vehicle Availability Status</button>
        </article>
      </div>
      `;
    })
    .join("");
}

function updateFleetAvailability(fleetId) {
  const select = document.getElementById(`avail-${fleetId}`);
  const fleet = getFleet();
  const idx = fleet.findIndex((f) => f.id === fleetId);
  if (idx < 0) return;

  fleet[idx].availability = select.value;
  saveFleet(fleet);
  renderOwnerFleet();
}

function updateBookingDecision(bookingId, decision) {
  const bookings = getBookings();
  const idx = bookings.findIndex((b) => b.id === bookingId);
  if (idx < 0) return;

  bookings[idx].status = decision;
  bookings[idx].liveStatus = decision === "accepted" ? "Owner accepted booking" : "Owner rejected booking";

  const fleet = getFleet();
  const vehicleIdx = fleet.findIndex((f) => f.id === bookings[idx].fleetId);
  if (vehicleIdx >= 0) {
    if (decision === "accepted") {
      fleet[vehicleIdx].availability = "booked";
    } else {
      fleet[vehicleIdx].availability = "available";
    }
    saveFleet(fleet);
  }

  saveBookings(bookings);
  addNotification({
    type: "booking_decision",
    title: decision === "accepted" ? "Booking Accepted" : "Booking Rejected",
    message: `${bookings[idx].ownerName} ${decision} booking for ${bookings[idx].vehicleName}.`,
    bookingId,
    forUsers: [bookings[idx].plannerId, bookings[idx].ownerEmail, "planner", "cab_owner"]
  });
  renderOwnerFleet();
  renderOwnerBookings();
  renderOwnerNotifications();
}

async function saveVehicle(event) {
  event.preventDefault();

  const session = getSessionUser();
  const type = document.getElementById("vehicle-type").value;
  const vehicleName = document.getElementById("vehicle-name").value.trim();
  const seats = Number(document.getElementById("vehicle-seats").value);
  const vehicleNo = document.getElementById("vehicle-number").value.trim();
  const licenseNo = document.getElementById("license-number").value.trim();
  const driverName = document.getElementById("driver-name").value.trim();
  const ownerName = document.getElementById("owner-name").value.trim();
  const ratePerDay = Number(document.getElementById("vehicle-rate").value);
  const location = document.getElementById("vehicle-location").value.trim();
  const availability = document.getElementById("vehicle-availability").value;

  if (!vehicleName || !seats || !vehicleNo || !licenseNo || !driverName || !ownerName || !ratePerDay || !location) {
    setOwnerMessage("Please fill all required vehicle details.", "danger");
    return;
  }

  let photoDataUrl = capturedPhotoDataUrl;
  const file = vehiclePhotoFile.files[0];
  if (file) {
    photoDataUrl = await fileToDataUrl(file);
  }

  const fleet = getFleet();
  fleet.unshift({
    id: `fleet_${Date.now()}`,
    type,
    vehicleName,
    seats,
    ownerName,
    driverName,
    vehicleNo,
    licenseNo,
    ownerEmail: session.email,
    ratePerDay,
    location,
    mapLabel: `${location} Pickup Zone`,
    availability,
    photoDataUrl: photoDataUrl || ""
  });

  saveFleet(fleet);
  ownerVehicleForm.reset();
  capturedPhotoDataUrl = "";
  ownerPhotoPreview.classList.add("d-none");
  setOwnerMessage("Vehicle saved successfully.", "success");
  renderOwnerFleet();
}

function updateProgress(bookingId, dayNumber) {
  const progress = getTripProgress();
  const notesInput = document.getElementById(`owner-note-${bookingId}-${dayNumber}`);
  const liveLocationInput = document.getElementById(`owner-live-location-${bookingId}-${dayNumber}`);
  const note = notesInput.value.trim() || "Tasks completed";
  const liveLocation = liveLocationInput.value.trim() || "Location not shared";

  progress.unshift({
    id: `progress_${Date.now()}`,
    bookingId,
    dayNumber,
    status: "completed",
    note,
    liveLocation,
    updatedAt: new Date().toISOString(),
    updatedBy: getSessionUser().name
  });

  saveTripProgress(progress);
  const booking = getBookings().find((b) => b.id === bookingId);
  if (booking) {
    addNotification({
      type: "trip_progress",
      title: `Day ${dayNumber} Completed`,
      message: `${booking.driverName || "Driver"} completed Day ${dayNumber}. Location: ${liveLocation}.`,
      bookingId,
      forUsers: [booking.plannerId, booking.ownerEmail, "planner", "cab_owner"]
    });
  }
  notesInput.value = "";
  liveLocationInput.value = "";
  renderOwnerBookings();
  renderOwnerNotifications();
}

function renderOwnerNotifications() {
  const session = getSessionUser();
  const notes = getNotificationsForUser(session).slice(0, 10);
  if (!notes.length) {
    ownerNotifications.innerHTML = "<p class='small text-secondary mb-0'>No notifications yet.</p>";
    return;
  }
  ownerNotifications.innerHTML = notes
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

function renderOwnerBookings() {
  const session = getSessionUser();
  const bookings = getBookings().filter((b) => b.ownerEmail === session.email);

  if (!bookings.length) {
    ownerBookings.innerHTML = `
      <div class="col-12"><div class="content-card p-4"><p class="mb-0 text-secondary">No bookings assigned yet.</p></div></div>
    `;
    return;
  }

  ownerBookings.innerHTML = bookings
    .map((b) => {
      const decisionButtons = b.status === "pending"
        ? `
          <div class="d-flex gap-2 mb-3">
            <button class="btn btn-sm btn-success" onclick="updateBookingDecision('${b.id}','accepted')">Accept Booking Request</button>
            <button class="btn btn-sm btn-outline-danger" onclick="updateBookingDecision('${b.id}','rejected')">Reject Booking Request</button>
          </div>
        `
        : `<p class="small mb-3">Booking Decision: <strong class="text-capitalize">${b.status}</strong></p>`;

      const dayRows = b.status === "accepted"
        ? Array.from({ length: b.days }, (_, i) => i + 1)
            .map(
              (day) => `
              <div class="col-md-6">
                <div class="content-card p-3 h-100">
                  <p class="mb-2 fw-medium">Day ${day} Update</p>
                  <input id="owner-note-${b.id}-${day}" class="form-control mb-2" placeholder="Completion note">
                  <input id="owner-live-location-${b.id}-${day}" class="form-control mb-2" placeholder="Live location (e.g. near Mall Road)">
                  <button class="btn btn-sm btn-success" onclick="updateProgress('${b.id}', ${day})">Mark Day ${day} Completed + Share Live Location</button>
                </div>
              </div>
            `
            )
            .join("")
        : `<div class='col-12'><p class='text-secondary small mb-0'>Daily updates enabled only after booking acceptance.</p></div>`;

      return `
      <div class="col-12">
        <article class="content-card p-4">
          <h3 class="h5 mb-2">${b.vehicleType} - ${b.vehicleName || b.vehicleModel || "Vehicle"}</h3>
          <p class="mb-1 text-secondary">Planner: ${b.plannerName}</p>
          <p class="mb-1 text-secondary">Journey: ${b.destinationName} | ${b.date} ${b.time}</p>
          <p class="mb-1 text-secondary">Pickup: ${b.pickup} | Drop: ${b.drop}</p>
          <p class="mb-3 text-secondary">Distance: ${b.distanceKm || "N/A"} km | ETA: ${b.eta || "N/A"}</p>
          ${decisionButtons}
          <div class="row g-2">${dayRows}</div>
        </article>
      </div>
    `;
    })
    .join("");
}

function initOwnerPage() {
  const role = getSessionRole();
  if (role !== "cab_owner") {
    ownerAccessDenied.classList.remove("d-none");
    return;
  }

  ownerContent.classList.remove("d-none");

  const currentFleet = getFleet();
  if (!currentFleet.length) {
    saveFleet(DEFAULT_FLEET);
  }

  ownerVehicleForm.addEventListener("submit", saveVehicle);

  vehiclePhotoFile.addEventListener("change", async () => {
    const file = vehiclePhotoFile.files[0];
    if (!file) return;
    const url = await fileToDataUrl(file);
    capturedPhotoDataUrl = url;
    ownerPhotoPreview.src = url;
    ownerPhotoPreview.classList.remove("d-none");
  });

  startCameraBtn.addEventListener("click", startCamera);
  capturePhotoBtn.addEventListener("click", capturePhotoFromCamera);

  renderOwnerFleet();
  renderOwnerBookings();
  renderOwnerNotifications();
  refreshOwnerNotificationsBtn.addEventListener("click", renderOwnerNotifications);
}

window.updateProgress = updateProgress;
window.updateFleetAvailability = updateFleetAvailability;
window.updateBookingDecision = updateBookingDecision;
window.addEventListener("beforeunload", stopCamera);
document.addEventListener("DOMContentLoaded", initOwnerPage);
