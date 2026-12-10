const services = [
  {
    name: "Web Portal",
    status: "Operational",
    update: "All web endpoints responding normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Elevated latency observed on payment confirmations."
  },
  {
    name: "Notification Worker",
    status: "Outage",
    update: "Email queue workers paused due to broker timeout."
  }
];

const tbody = document.getElementById("services-tbody");
const statusFilter = document.getElementById("status-filter");
const emptyFilterMsg = document.getElementById("empty-filter-msg");
const overallStatusText = document.getElementById("overall-status-text");
const countOperational = document.getElementById("count-operational");
const countDegraded = document.getElementById("count-degraded");
const countOutage = document.getElementById("count-outage");

function renderSummary() {
  const opCount = services.filter((s) => s.status === "Operational").length;
  const degCount = services.filter((s) => s.status === "Degraded").length;
  const outCount = services.filter((s) => s.status === "Outage").length;

  countOperational.textContent = `${opCount} Operational`;
  countDegraded.textContent = `${degCount} Degraded`;
  countOutage.textContent = `${outCount} Outage`;

  if (degCount === 0 && outCount === 0) {
    overallStatusText.textContent = "All systems operational";
  } else {
    overallStatusText.textContent = "Some services are affected";
  }
}

function renderServices(filterValue) {
  tbody.innerHTML = "";
  const filtered =
    filterValue === "All"
      ? services
      : services.filter((s) => s.status === filterValue);

  if (filtered.length === 0) {
    emptyFilterMsg.hidden = false;
    return;
  }

  emptyFilterMsg.hidden = true;

  filtered.forEach((service) => {
    const tr = document.createElement("tr");

    const nameTd = document.createElement("td");
    nameTd.textContent = service.name;

    const statusTd = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `badge ${service.status.toLowerCase()}`;
    badge.textContent = service.status;
    statusTd.appendChild(badge);

    const updateTd = document.createElement("td");
    updateTd.textContent = service.update;

    tr.appendChild(nameTd);
    tr.appendChild(statusTd);
    tr.appendChild(updateTd);
    tbody.appendChild(tr);
  });
}

statusFilter.addEventListener("change", (e) => {
  renderServices(e.target.value);
});

// Incident Form Handling
const incidentForm = document.getElementById("incident-form");
const serviceSelect = document.getElementById("service-select");
const incidentSummary = document.getElementById("incident-summary");
const serviceError = document.getElementById("service-error");
const summaryError = document.getElementById("summary-error");
const formFeedback = document.getElementById("form-feedback");

if (incidentForm) {
  incidentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    serviceError.textContent = "";
    summaryError.textContent = "";
    formFeedback.textContent = "";

    const selectedService = serviceSelect.value.trim();
    const summaryText = incidentSummary.value.trim();
    let isValid = true;

    if (!selectedService) {
      serviceError.textContent = "Please select an affected service.";
      isValid = false;
    }

    if (summaryText.length < 10 || summaryText.length > 120) {
      summaryError.textContent = "Incident summary must be between 10 and 120 characters.";
      isValid = false;
    }

    if (!isValid) return;

    formFeedback.textContent = `Demo report accepted for ${selectedService}: "${summaryText}"`;
    incidentForm.reset();
  });
}

// Initial render
renderSummary();
renderServices("All");