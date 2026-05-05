const navLinks = [
  { id: "home", label: "Home", href: "../index.html", rootHref: "index.html" },
  { id: "packages", label: "Tour Packages", href: "tour-packages.html" },
  { id: "auth", label: "Login/Signup", href: "login-signup.html" },
  { id: "input", label: "Trip Input", href: "trip-input.html" },
  { id: "itinerary", label: "Itinerary", href: "itinerary.html" },
  { id: "budget", label: "Budget", href: "budget-breakdown.html" },
  { id: "destination", label: "Destinations", href: "destination-details.html" },
  { id: "summary", label: "Summary", href: "trip-summary.html" },
  { id: "saved", label: "Saved Trips", href: "saved-trips.html" },
  { id: "fleet", label: "Fleet Booking", href: "fleet-booking.html", roles: ["planner"] },
  { id: "live", label: "Live Status", href: "live-trip-status.html", roles: ["planner"] },
  { id: "owner", label: "Owner Dashboard", href: "owner-dashboard.html", roles: ["cab_owner"] }
];

function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const page = document.body.dataset.page || "";
  const inRoot = window.location.pathname.endsWith("index.html") || window.location.pathname === "/" || window.location.pathname === "";
  const sessionRaw = localStorage.getItem("stp_session_user");
  const sessionUser = sessionRaw ? JSON.parse(sessionRaw) : null;
  const role = sessionUser ? sessionUser.role : null;

  const links = navLinks
    .filter((link) => !link.roles || (role && link.roles.includes(role)))
    .map((link) => {
      const href = inRoot ? (link.rootHref || `pages/${link.href}`) : link.href;
      const activeClass = page === link.id ? "active" : "";
      return `<li class="nav-item"><a class="nav-link ${activeClass}" href="${href}">${link.label}</a></li>`;
    })
    .join("");

  header.innerHTML = `
    <nav class="navbar navbar-expand-lg sticky-top bg-body-tertiary border-bottom">
      <div class="container">
        <a class="navbar-brand fw-bold" href="${inRoot ? "index.html" : "../index.html"}">Smart Travel Planner</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0">${links}</ul>
          ${
            sessionUser
              ? `<button id="global-logout-btn" class="btn btn-sm btn-outline-danger ms-lg-3">Logout</button>`
              : ""
          }
        </div>
      </div>
    </nav>
  `;

  const logoutBtn = document.getElementById("global-logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("stp_session_user");
      window.location.href = inRoot ? "index.html" : "login-signup.html";
    });
  }
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  footer.innerHTML = `
    <div class="container py-4">
      <p class="mb-1 fw-medium">Smart Travel Planner</p>
      <p class="mb-0 small text-secondary">Plan better trips with personalized itineraries and budget insights.</p>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
});
