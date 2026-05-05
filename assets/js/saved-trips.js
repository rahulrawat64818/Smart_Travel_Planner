const savedTripsList = document.getElementById("saved-trips-list");
const savedEmptyState = document.getElementById("saved-empty-state");
const savedMessage = document.getElementById("saved-message");
const clearSavedTripsBtn = document.getElementById("clear-saved-trips-btn");

function setSavedMessage(text, type) {
  savedMessage.className = `small mt-3 text-${type}`;
  savedMessage.textContent = text;
}

function renderSavedTrips() {
  const trips = getSavedTrips();
  if (!trips.length) {
    savedEmptyState.classList.remove("d-none");
    savedTripsList.innerHTML = "";
    return;
  }

  savedEmptyState.classList.add("d-none");
  savedTripsList.innerHTML = trips
    .map(
      (trip) => `
        <div class="col-12">
          <article class="content-card p-4">
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
              <div>
                <h3 class="h5 mb-1">${trip.destinationName} (${trip.days} day${trip.days > 1 ? "s" : ""})</h3>
                <p class="mb-1 text-secondary">${trip.travelTypeLabel} | Budget: INR ${Number(trip.budget).toLocaleString("en-IN")}</p>
                <p class="mb-0 small text-secondary">Saved on: ${new Date(trip.savedAt || trip.createdAt).toLocaleString()}</p>
              </div>
              <div class="d-flex gap-2 no-print">
                <button class="btn btn-sm btn-primary" data-action="load" data-id="${trip.id}">Load Trip</button>
                <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${trip.id}">Delete</button>
              </div>
            </div>
          </article>
        </div>
      `
    )
    .join("");
}

function loadTrip(tripId) {
  const trips = getSavedTrips();
  const selected = trips.find((trip) => trip.id === tripId);
  if (!selected) return;
  setCurrentTrip(selected);
  window.location.href = "trip-summary.html";
}

function deleteTrip(tripId) {
  const trips = getSavedTrips();
  const updated = trips.filter((trip) => trip.id !== tripId);
  saveSavedTrips(updated);
  setSavedMessage("Trip deleted.", "success");
  renderSavedTrips();
}

function clearAllTrips() {
  saveSavedTrips([]);
  setSavedMessage("All saved trips removed.", "success");
  renderSavedTrips();
}

document.addEventListener("DOMContentLoaded", () => {
  renderSavedTrips();

  savedTripsList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;
    if (action === "load") loadTrip(id);
    if (action === "delete") deleteTrip(id);
  });

  clearSavedTripsBtn.addEventListener("click", clearAllTrips);
});
