const packageGrid = document.getElementById("package-grid");
const packageCountLabel = document.getElementById("package-count-label");
const sortPackages = document.getElementById("sort-packages");
const themeFilter = document.getElementById("theme-filter");
const priceFilters = Array.from(document.querySelectorAll(".price-filter"));
const durationFilters = Array.from(document.querySelectorAll(".duration-filter"));
const resetFilters = document.getElementById("reset-filters");

const TOUR_PACKAGES = [
  { title: "Goa Coastal Escape", nights: "6N/5D", days: 6, price: 18500, theme: "family", location: "Goa", image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop" },
  { title: "Rishikesh Adventure Ride", nights: "4N/3D", days: 4, price: 12500, theme: "adventure", location: "Rishikesh", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop" },
  { title: "Nainital Lake Retreat", nights: "7N/6D", days: 7, price: 21999, theme: "honeymoon", location: "Nainital", image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?q=80&w=1200&auto=format&fit=crop" },
  { title: "Dubai Skyline Tour", nights: "4N/3D", days: 4, price: 45000, theme: "luxury", location: "Dubai", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop" },
  { title: "Mussoorie Budget Break", nights: "3N/2D", days: 3, price: 8999, theme: "budget", location: "Mussoorie", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop" },
  { title: "Auli Snow Explorer", nights: "5N/4D", days: 5, price: 26500, theme: "adventure", location: "Auli", image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=1200&auto=format&fit=crop" },
  { title: "Paris Classic Escape", nights: "6N/5D", days: 6, price: 96000, theme: "luxury", location: "Paris", image: "https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=1200&auto=format&fit=crop" },
  { title: "Haridwar Spiritual Journey", nights: "3N/2D", days: 3, price: 11200, theme: "family", location: "Haridwar", image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1200&auto=format&fit=crop" }
];

function getSelectedRanges(filters) {
  return filters.filter((f) => f.checked).map((f) => Number(f.value));
}

function applyFilters(packages) {
  const selectedTheme = themeFilter.value;
  const selectedPrices = getSelectedRanges(priceFilters);
  const selectedDurations = getSelectedRanges(durationFilters);

  return packages.filter((pkg) => {
    const themeMatch = selectedTheme === "all" || pkg.theme === selectedTheme;

    let priceMatch = true;
    if (selectedPrices.length) {
      priceMatch = selectedPrices.some((max) => {
        if (max === 10000) return pkg.price <= 10000;
        if (max === 20000) return pkg.price > 10000 && pkg.price <= 20000;
        return pkg.price > 20000 && pkg.price <= 50000;
      });
    }

    let durationMatch = true;
    if (selectedDurations.length) {
      durationMatch = selectedDurations.some((maxDays) => {
        if (maxDays === 4) return pkg.days <= 4;
        if (maxDays === 9) return pkg.days >= 5 && pkg.days <= 9;
        return pkg.days >= 10;
      });
    }

    return themeMatch && priceMatch && durationMatch;
  });
}

function applySort(packages) {
  const sortBy = sortPackages.value;
  const arr = [...packages];

  if (sortBy === "price_low") arr.sort((a, b) => a.price - b.price);
  if (sortBy === "price_high") arr.sort((a, b) => b.price - a.price);
  if (sortBy === "duration") arr.sort((a, b) => a.days - b.days);

  return arr;
}

function renderPackages() {
  const filtered = applyFilters(TOUR_PACKAGES);
  const sorted = applySort(filtered);

  packageCountLabel.textContent = `Showing ${sorted.length} Tour Packages`;

  packageGrid.innerHTML = sorted
    .map(
      (pkg) => `
      <div class="col-md-6 col-xl-4">
        <article class="package-card h-100">
          <img src="${pkg.image}" alt="${pkg.title}">
          <div class="package-info">
            <p class="small text-secondary mb-1">${pkg.nights} • ${pkg.location}</p>
            <h3 class="h6 mb-2">${pkg.title}</h3>
            <p class="mb-2 text-secondary text-capitalize">${pkg.theme} package</p>
            <div class="d-flex justify-content-between align-items-center">
              <strong>₹${pkg.price.toLocaleString("en-IN")}</strong>
              <a class="btn btn-sm btn-danger" href="trip-input.html">Get Quotes</a>
            </div>
          </div>
        </article>
      </div>
      `
    )
    .join("");
}

function resetAllFilters() {
  themeFilter.value = "all";
  priceFilters.forEach((item) => {
    item.checked = false;
  });
  durationFilters.forEach((item) => {
    item.checked = false;
  });
  sortPackages.value = "relevance";
  renderPackages();
}

document.addEventListener("DOMContentLoaded", () => {
  renderPackages();

  [themeFilter, sortPackages, ...priceFilters, ...durationFilters].forEach((node) => {
    node.addEventListener("change", renderPackages);
  });

  resetFilters.addEventListener("click", resetAllFilters);
});
