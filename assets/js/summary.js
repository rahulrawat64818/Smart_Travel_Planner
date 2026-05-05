const summaryEmptyState = document.getElementById("summary-empty-state");
const summaryContent = document.getElementById("summary-content");
const summaryTitle = document.getElementById("summary-title");
const summaryMeta = document.getElementById("summary-meta");
const summaryMessage = document.getElementById("summary-message");
const saveTripBtn = document.getElementById("save-trip-btn");
const printSummaryBtn = document.getElementById("print-summary-btn");
const downloadSummaryBtn = document.getElementById("download-summary-btn");
const summaryBudgetTable = document.getElementById("summary-budget-table");
const summaryItinerary = document.getElementById("summary-itinerary");

let activeTrip = null;

function setSummaryMessage(text, type) {
  summaryMessage.className = `small mt-3 text-${type}`;
  summaryMessage.textContent = text;
}

function formatInr(value) {
  return `INR ${Number(value).toLocaleString("en-IN")}`;
}

function getBudgetRows(trip) {
  const profile = BUDGET_RULES[trip.travelType] || BUDGET_RULES.relaxation;
  const entries = Object.entries(profile);
  let running = 0;

  return entries.map(([key, share], index) => {
    let amount = Math.round((trip.budget * share) / 100);
    if (index === entries.length - 1) {
      amount = trip.budget - running;
    } else {
      running += amount;
    }

    return {
      category: BUDGET_LABELS[key] || key,
      share,
      amount
    };
  });
}

function getItineraryRows(trip) {
  const details = DESTINATION_DETAILS[trip.destinationId];
  const fallback = details
    ? {
        morning: details.places.map((place) => `Explore ${place.name}`),
        afternoon: details.places.map((place) => `Local cuisine break near ${place.name}`),
        evening: ["Leisure and sunset view", "Cultural walk and dinner", "Relaxed evening at stay"]
      }
    : null;

  const library = ITINERARY_LIBRARY[trip.destinationId] || fallback;
  if (!library) return [];

  const rows = [];
  const placePool = details?.places?.map((p) => p.name) || [trip.destinationName];
  const morningVerbs = ["Guided visit", "Scenic walk", "Local discovery", "Photo trail", "Landmark tour", "Nature stretch", "City orientation"];
  const afternoonVerbs = ["Food + attraction block", "Museum/point visit", "Market and cafe trail", "Adventure slot", "Hidden gems route", "Cultural immersion", "Riverside break"];
  const eveningVerbs = ["Sunset session", "Cultural evening", "Street food walk", "Night market", "Dinner with view", "Leisure stroll", "Wrap-up and prep"];

  for (let day = 1; day <= trip.days; day += 1) {
    const i = day - 1;
    rows.push({
      day,
      morning: i < library.morning.length
        ? library.morning[i]
        : `${morningVerbs[i % morningVerbs.length]} around ${placePool[i % placePool.length]}`,
      afternoon: i < library.afternoon.length
        ? library.afternoon[i]
        : `${afternoonVerbs[i % afternoonVerbs.length]} near ${placePool[(i + 1) % placePool.length]}`,
      evening: i < library.evening.length
        ? library.evening[i]
        : `${eveningVerbs[i % eveningVerbs.length]} at ${placePool[(i + 2) % placePool.length]}`
    });
  }
  return rows;
}

function renderSummaryCards(trip) {
  const statePart = trip.destinationState ? `${trip.destinationState}, ` : "";
  document.getElementById("card-destination").textContent = `${trip.destinationName}, ${statePart}${trip.destinationCountry}`;
  document.getElementById("card-travel-type").textContent = trip.travelTypeLabel;
  document.getElementById("card-days").textContent = `${trip.days} day(s)`;
  document.getElementById("card-budget").textContent = formatInr(trip.budget);
}

function renderBudgetTable(trip) {
  const rows = getBudgetRows(trip);
  summaryBudgetTable.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${row.category}</td>
          <td>${row.share}%</td>
          <td class="text-end">${formatInr(row.amount)}</td>
        </tr>
      `
    )
    .join("");
}

function renderItineraryPreview(trip) {
  const rows = getItineraryRows(trip);
  summaryItinerary.innerHTML = rows
    .map(
      (row) => `
        <div class="col-12">
          <article class="content-card p-3 itinerary-card">
            <h4 class="h6 mb-2">Day ${row.day}</h4>
            <ul class="mb-0">
              <li><strong>Morning:</strong> ${row.morning}</li>
              <li><strong>Afternoon:</strong> ${row.afternoon}</li>
              <li><strong>Evening:</strong> ${row.evening}</li>
            </ul>
          </article>
        </div>
      `
    )
    .join("");
}

function renderTopSummary(trip) {
  summaryTitle.textContent = `${trip.destinationName} Trip Summary`;
  summaryMeta.textContent = `${trip.travelTypeLabel} | ${trip.days} day(s) | Budget per day: ${formatInr(trip.budgetPerDay)}`;
}

function handleSaveTrip() {
  if (!activeTrip) return;

  const trips = getSavedTrips();
  const exists = trips.some((trip) => trip.id === activeTrip.id);
  if (exists) {
    setSummaryMessage("This trip is already saved.", "warning");
    return;
  }

  const tripToSave = {
    ...activeTrip,
    savedAt: new Date().toISOString()
  };
  trips.unshift(tripToSave);
  saveSavedTrips(trips);
  setSummaryMessage("Trip saved successfully.", "success");
}

function handleDownload() {
  if (!activeTrip) return;
  const filename = `${activeTrip.destinationName.toLowerCase().replace(/\s+/g, "-")}-trip-summary.json`;
  const blob = new Blob([JSON.stringify(activeTrip, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function initSummaryPage() {
  const trip = getCurrentTrip();
  if (!trip || !trip.destinationId) {
    summaryEmptyState.classList.remove("d-none");
    return;
  }

  activeTrip = trip;
  summaryContent.classList.remove("d-none");
  renderTopSummary(trip);
  renderSummaryCards(trip);
  renderBudgetTable(trip);
  renderItineraryPreview(trip);

  saveTripBtn.addEventListener("click", handleSaveTrip);
  printSummaryBtn.addEventListener("click", () => window.print());
  downloadSummaryBtn.addEventListener("click", handleDownload);
}

document.addEventListener("DOMContentLoaded", initSummaryPage);
