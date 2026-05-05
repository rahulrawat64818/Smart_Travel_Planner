const budgetEmptyState = document.getElementById("budget-empty-state");
const budgetContent = document.getElementById("budget-content");
const budgetTitle = document.getElementById("budget-title");
const budgetMeta = document.getElementById("budget-meta");
const budgetTableBody = document.getElementById("budget-table-body");
const budgetTotal = document.getElementById("budget-total");
const budgetChartCanvas = document.getElementById("budget-chart");

let budgetChartInstance = null;

function getBudgetProfile(trip) {
  return BUDGET_RULES[trip.travelType] || BUDGET_RULES.relaxation;
}

function calculateBreakdown(totalBudget, profile) {
  const entries = Object.entries(profile);
  const breakdown = [];
  let runningTotal = 0;

  entries.forEach(([key, percentage], index) => {
    let amount = Math.round((totalBudget * percentage) / 100);

    if (index === entries.length - 1) {
      amount = totalBudget - runningTotal;
    } else {
      runningTotal += amount;
    }

    breakdown.push({
      key,
      label: BUDGET_LABELS[key] || key,
      percentage,
      amount
    });
  });

  return breakdown;
}

function renderHeader(trip) {
  budgetTitle.textContent = `${trip.destinationName} Budget Breakdown`;
  budgetMeta.textContent = `${trip.travelTypeLabel} trip | ${trip.days} days | Total Budget: INR ${trip.budget.toLocaleString("en-IN")}`;
}

function renderTable(rows, totalBudget) {
  budgetTableBody.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${row.label}</td>
          <td>${row.percentage}%</td>
          <td class="text-end">INR ${row.amount.toLocaleString("en-IN")}</td>
        </tr>
      `
    )
    .join("");

  budgetTotal.textContent = `INR ${totalBudget.toLocaleString("en-IN")}`;
}

function renderChart(rows) {
  const labels = rows.map((row) => row.label);
  const data = rows.map((row) => row.amount);
  const colors = ["#0b3c5d", "#328cc1", "#d9b310", "#38a169", "#f97316"];

  if (budgetChartInstance) {
    budgetChartInstance.destroy();
  }

  budgetChartInstance = new Chart(budgetChartCanvas, {
    type: "pie",
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: colors,
          borderColor: "#ffffff",
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom"
        },
        tooltip: {
          callbacks: {
            label(context) {
              const value = Number(context.parsed || 0);
              return `${context.label}: INR ${value.toLocaleString("en-IN")}`;
            }
          }
        }
      }
    }
  });
}

function initBudgetPage() {
  const trip = getCurrentTrip();

  if (!trip || !trip.budget || !trip.travelType) {
    budgetEmptyState.classList.remove("d-none");
    return;
  }

  const profile = getBudgetProfile(trip);
  const breakdown = calculateBreakdown(trip.budget, profile);

  budgetContent.classList.remove("d-none");
  renderHeader(trip);
  renderTable(breakdown, trip.budget);
  renderChart(breakdown);
}

document.addEventListener("DOMContentLoaded", initBudgetPage);
