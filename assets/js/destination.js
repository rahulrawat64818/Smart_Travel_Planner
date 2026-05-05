const destinationEmptyState = document.getElementById("destination-empty-state");
const destinationContent = document.getElementById("destination-content");
const destinationTitle = document.getElementById("destination-title");
const destinationOverview = document.getElementById("destination-overview");
const destinationBestTime = document.getElementById("destination-best-time");
const destinationFamousFor = document.getElementById("destination-famous-for");
const placeList = document.getElementById("place-list");

function renderPlaceCards(places) {
  placeList.innerHTML = places
    .map(
      (place) => `
        <div class="col-md-6 col-xl-4">
          <article class="content-card p-4 place-card h-100">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
              <h4 class="h6 mb-0">${place.name}</h4>
              <span class="badge text-bg-light border">${place.type}</span>
            </div>
            <p class="text-secondary mb-3">${place.description}</p>
            <p class="mb-0 small"><strong>Ideal Duration:</strong> ${place.idealDuration}</p>
          </article>
        </div>
      `
    )
    .join("");
}

function renderDestinationDetails(trip, details) {
  const statePart = trip.destinationState ? `${trip.destinationState}, ` : "";
  destinationTitle.textContent = `${trip.destinationName}, ${statePart}${trip.destinationCountry}`;
  destinationOverview.textContent = details.overview;
  destinationBestTime.textContent = details.bestTime;
  destinationFamousFor.textContent = details.famousFor;
  renderPlaceCards(details.places);
}

function initDestinationPage() {
  const trip = getCurrentTrip();
  if (!trip || !trip.destinationId) {
    destinationEmptyState.classList.remove("d-none");
    return;
  }

  const details = DESTINATION_DETAILS[trip.destinationId];
  if (!details) {
    destinationEmptyState.classList.remove("d-none");
    return;
  }

  destinationContent.classList.remove("d-none");
  renderDestinationDetails(trip, details);
}

document.addEventListener("DOMContentLoaded", initDestinationPage);
