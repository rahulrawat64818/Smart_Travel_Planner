const itineraryEmptyState = document.getElementById("itinerary-empty-state");
const itineraryContent = document.getElementById("itinerary-content");
const itineraryList = document.getElementById("itinerary-list");
const tripTitle = document.getElementById("trip-title");
const tripMeta = document.getElementById("trip-meta");

function getActivityForSlot(slots, dayIndex) {
  return slots[dayIndex % slots.length];
}

function getThemeTip(travelType) {
  const tips = {
    adventure: "Include one outdoor thrill and keep a hydration break daily.",
    relaxation: "Keep slower mornings and avoid overpacked schedules.",
    family: "Choose child-friendly spots and add flexible rest windows.",
    romantic: "Reserve scenic dinners and sunset experiences in advance.",
    cultural: "Add local museum, heritage walk, and one food trail stop.",
    business: "Keep commute buffers and one short leisure activity each day."
  };
  return tips[travelType] || "Balance sightseeing, meals, and rest across each day.";
}

function buildDayPlan(trip, dayNumber, library) {
  const dayIndex = dayNumber - 1;
  const details = DESTINATION_DETAILS[trip.destinationId];
  const placePool = details?.places?.map((p) => p.name) || [trip.destinationName];

  const dayThemes = [
    "Arrival & Orientation",
    "Heritage & Culture",
    "Nature & Scenic",
    "Adventure & Local Life",
    "Deep Exploration",
    "Leisure & Shopping",
    "Signature Highlights"
  ];

  const morningVerbs = ["Guided visit", "Scenic walk", "Local discovery", "Photo trail", "Temple/landmark tour", "Nature stretch", "City orientation"];
  const afternoonVerbs = ["Food + attraction block", "Museum/point visit", "Market and cafe trail", "Adventure slot", "Hidden gems route", "Cultural immersion", "Lakeside/riverside break"];
  const eveningVerbs = ["Sunset session", "Cultural evening", "Street food walk", "Night market", "Dinner with view", "Leisure stroll", "Wrap-up and prep"];

  const morningPlace = placePool[dayIndex % placePool.length];
  const afternoonPlace = placePool[(dayIndex + 1) % placePool.length];
  const eveningPlace = placePool[(dayIndex + 2) % placePool.length];

  const morning = dayIndex < library.morning.length
    ? library.morning[dayIndex]
    : `${morningVerbs[dayIndex % morningVerbs.length]} around ${morningPlace}`;

  const afternoon = dayIndex < library.afternoon.length
    ? library.afternoon[dayIndex]
    : `${afternoonVerbs[dayIndex % afternoonVerbs.length]} near ${afternoonPlace}`;

  const evening = dayIndex < library.evening.length
    ? library.evening[dayIndex]
    : `${eveningVerbs[dayIndex % eveningVerbs.length]} at ${eveningPlace}`;

  return {
    day: dayNumber,
    title: `Day ${dayNumber} - ${dayThemes[dayIndex % dayThemes.length]}`,
    morning,
    afternoon,
    evening,
    estimatedCost: trip.budgetPerDay
  };
}

function getFallbackLibrary(destinationId) {
  const details = DESTINATION_DETAILS[destinationId];
  if (!details || !details.places || !details.places.length) return null;

  const placeNames = details.places.map((place) => place.name);
  return {
    morning: placeNames.map((place) => `Explore ${place}`),
    afternoon: placeNames.map((place) => `Local lunch and visit around ${place}`),
    evening: ["Sunset viewpoint and local market walk", "Cultural dinner and leisure", "Relaxed evening at stay"]
  };
}

function renderItinerary(trip) {
  const library = ITINERARY_LIBRARY[trip.destinationId] || getFallbackLibrary(trip.destinationId);
  const items = [];

  for (let day = 1; day <= trip.days; day += 1) {
    items.push(buildDayPlan(trip, day, library));
  }

  itineraryList.innerHTML = items
    .map(
      (item) => `
      <div class="col-12">
        <article class="content-card p-4 itinerary-card">
          <div class="d-flex flex-wrap justify-content-between gap-2 mb-3">
            <h3 class="h5 mb-0">${item.title}</h3>
            <span class="badge text-bg-light border">Est. INR ${item.estimatedCost.toLocaleString("en-IN")}</span>
          </div>
          <ul class="mb-3">
            <li><strong>Morning:</strong> ${item.morning}</li>
            <li><strong>Afternoon:</strong> ${item.afternoon}</li>
            <li><strong>Evening:</strong> ${item.evening}</li>
          </ul>
          <p class="mb-0 text-secondary"><strong>Tip:</strong> ${getThemeTip(trip.travelType)}</p>
        </article>
      </div>
    `
    )
    .join("");
}

function renderTripHeader(trip) {
  tripTitle.textContent = `${trip.destinationName} ${trip.days}-Day Itinerary`;
  tripMeta.textContent = `${trip.travelTypeLabel} trip | Total Budget: INR ${trip.budget.toLocaleString("en-IN")} | Per Day: INR ${trip.budgetPerDay.toLocaleString("en-IN")}`;
}

function initItineraryPage() {
  const trip = getCurrentTrip();
  const library = trip ? (ITINERARY_LIBRARY[trip.destinationId] || getFallbackLibrary(trip.destinationId)) : null;

  if (!trip || !trip.destinationId || !trip.days || !library) {
    itineraryEmptyState.classList.remove("d-none");
    return;
  }

  itineraryContent.classList.remove("d-none");
  renderTripHeader(trip);
  renderItinerary(trip);
}

document.addEventListener("DOMContentLoaded", initItineraryPage);
