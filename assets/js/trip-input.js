const tripForm = document.getElementById("trip-form");
const destinationSelect = document.getElementById("destination");
const travelTypeSelect = document.getElementById("travel-type");
const daysInput = document.getElementById("days");
const budgetInput = document.getElementById("budget");
const startDateInput = document.getElementById("start-date");
const travelersInput = document.getElementById("travelers");
const notesInput = document.getElementById("trip-notes");
const formMessage = document.getElementById("trip-form-message");
const sessionInfo = document.getElementById("session-info");
const resetBtn = document.getElementById("reset-trip-form");

function showFormMessage(text, type) {
  formMessage.className = `small mt-3 text-${type}`;
  formMessage.textContent = text;
}

function populateDestinations() {
  const sortedDestinations = [...DESTINATIONS].sort((a, b) => a.name.localeCompare(b.name));

  sortedDestinations.forEach((destination) => {
    const option = document.createElement("option");
    option.value = destination.id;
    option.textContent = `${destination.name}, ${destination.state} (${destination.country})`;
    destinationSelect.appendChild(option);
  });
}

function populateTravelTypes() {
  TRAVEL_TYPES.forEach((type) => {
    const option = document.createElement("option");
    option.value = type.value;
    option.textContent = type.label;
    travelTypeSelect.appendChild(option);
  });
}

function fillFormFromTrip(trip) {
  if (!trip) return;

  destinationSelect.value = trip.destinationId || "";
  travelTypeSelect.value = trip.travelType || "";
  daysInput.value = trip.days || "";
  budgetInput.value = trip.budget || "";
  startDateInput.value = trip.startDate || "";
  travelersInput.value = trip.travelers || "";
  notesInput.value = trip.notes || "";
}

function applyQuickSearchDestination() {
  const quickSearchValue = localStorage.getItem("stp_quick_search_destination");
  if (!quickSearchValue) return;

  const normalized = quickSearchValue.trim().toLowerCase();
  const matched = DESTINATIONS.find(
    (d) =>
      d.name.toLowerCase().includes(normalized) ||
      d.state.toLowerCase().includes(normalized)
  );

  if (matched) {
    destinationSelect.value = matched.id;
  }

  localStorage.removeItem("stp_quick_search_destination");
}

function validateForm() {
  const destinationId = destinationSelect.value;
  const travelType = travelTypeSelect.value;
  const days = Number(daysInput.value);
  const budget = Number(budgetInput.value);
  const travelers = travelersInput.value ? Number(travelersInput.value) : 1;

  if (!destinationId || !travelType || !daysInput.value || !budgetInput.value) {
    return "Please fill all required fields.";
  }

  if (Number.isNaN(days) || days < 1 || days > 30) {
    return "Days must be between 1 and 30.";
  }

  if (Number.isNaN(budget) || budget < 1000) {
    return "Budget must be at least 1000 INR.";
  }

  if (Number.isNaN(travelers) || travelers < 1 || travelers > 20) {
    return "Travelers must be between 1 and 20.";
  }

  return null;
}

function handleSubmit(event) {
  event.preventDefault();

  const error = validateForm();
  if (error) {
    showFormMessage(error, "danger");
    return;
  }

  const sessionUser = getSessionUser();
  const selectedDestination = DESTINATIONS.find((item) => item.id === destinationSelect.value);
  const selectedTravelType = TRAVEL_TYPES.find((item) => item.value === travelTypeSelect.value);

  const trip = {
    id: `trip_${Date.now()}`,
    userId: sessionUser ? sessionUser.id : null,
    userName: sessionUser ? sessionUser.name : "Guest",
    destinationId: selectedDestination.id,
    destinationName: selectedDestination.name,
    destinationState: selectedDestination.state,
    destinationCountry: selectedDestination.country,
    travelType: selectedTravelType.value,
    travelTypeLabel: selectedTravelType.label,
    days: Number(daysInput.value),
    budget: Number(budgetInput.value),
    budgetPerDay: Math.round(Number(budgetInput.value) / Number(daysInput.value)),
    startDate: startDateInput.value || null,
    travelers: travelersInput.value ? Number(travelersInput.value) : 1,
    notes: notesInput.value.trim(),
    createdAt: new Date().toISOString()
  };

  setCurrentTrip(trip);
  showFormMessage("Trip details saved. Redirecting to itinerary...", "success");
  setTimeout(() => {
    window.location.href = "itinerary.html";
  }, 700);
}

function handleReset() {
  tripForm.reset();
  formMessage.textContent = "";
}

function renderSessionInfo() {
  const sessionUser = getSessionUser();
  sessionInfo.classList.remove("d-none");

  if (sessionUser) {
    sessionInfo.classList.remove("alert-warning");
    sessionInfo.classList.add("alert-info");
    sessionInfo.textContent = `Planning as ${sessionUser.name} (${sessionUser.email})`;
    return;
  }

  sessionInfo.classList.remove("alert-info");
  sessionInfo.classList.add("alert-warning");
  sessionInfo.innerHTML = `You are planning as Guest. <a href="login-signup.html">Login</a> to associate trips with your account.`;
}

document.addEventListener("DOMContentLoaded", () => {
  if (getSessionRole() === "cab_owner") {
    window.location.href = "owner-dashboard.html";
    return;
  }

  populateDestinations();
  populateTravelTypes();
  renderSessionInfo();
  fillFormFromTrip(getCurrentTrip());
  applyQuickSearchDestination();

  tripForm.addEventListener("submit", handleSubmit);
  resetBtn.addEventListener("click", handleReset);
});
