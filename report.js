// =====================================
// After You Report It – report.js
// The "Try a practice report" journey:
//   1. Your practice report (empty state or your saved report)
//   2. The form (with error messages)
//   3. Success screen
//   4. Follow your report, one update at a time
// Nothing is sent anywhere. The report is only saved in this browser.
// The words for each status come from statuses.js.
// =====================================

let views = document.querySelectorAll(".view");
let form = document.getElementById("reportForm");
let report = loadReport(); // null means "no practice report yet"


// ---------- Showing one view at a time ----------

function showView(id) {
  for (let i = 0; i < views.length; i++) {
    views[i].hidden = true;
  }
  let view = document.getElementById(id);
  view.hidden = false;
  window.scrollTo(0, 0);
  // Move keyboard and screen reader focus to the new heading
  view.querySelector("h1").focus();
}


// ---------- Saving in this browser only ----------
// (try/catch because some browsers block storage, like private mode)

function loadReport() {
  try {
    let text = localStorage.getItem("practiceReport");
    if (text) {
      return JSON.parse(text);
    }
  } catch (error) {}
  return null;
}

function saveReport() {
  try {
    localStorage.setItem("practiceReport", JSON.stringify(report));
  } catch (error) {}
}

function deleteReport() {
  report = null;
  try {
    localStorage.removeItem("practiceReport");
  } catch (error) {}
}


// ---------- View 1: your practice report ----------

function showList() {
  let emptyState = document.getElementById("emptyState");
  let reportCard = document.getElementById("reportCard");

  if (report === null) {
    emptyState.hidden = false;
    reportCard.hidden = true;
  } else {
    emptyState.hidden = true;
    reportCard.hidden = false;
    document.getElementById("cardNumber").textContent = report.number;
    document.getElementById("cardLocation").textContent = report.location;
    document.getElementById("cardStatus").textContent = STATUSES[report.statusIndex].name;
  }
  showView("view-list");
}

document.getElementById("startButton").onclick = function () {
  clearErrors();
  showView("view-form");
};

document.getElementById("openButton").onclick = showFollow;

document.getElementById("deleteButton").onclick = function () {
  deleteReport();
  showList();
};


// ---------- View 2: the form ----------

// Returns a list of problems. An empty list means the form is OK.
function checkForm() {
  let errors = [];
  let chosen = form.querySelector('input[name="problem"]:checked');
  let location = document.getElementById("location").value.trim();
  let details = document.getElementById("details").value.trim();

  if (chosen === null) {
    errors.push({ field: "problem", link: "problem-seat", message: "Choose what's wrong with the bench." });
  }
  if (location.length < 5) {
    errors.push({ field: "location", link: "location", message: "Add where the bench is, like cross streets or a nearby address." });
  }
  if (chosen !== null && chosen.value === "other" && details === "") {
    errors.push({ field: "details", link: "details", message: "Describe the problem, since you chose \"Something else.\"" });
  }
  return errors;
}

function showErrors(errors) {
  clearErrors();

  // A box at the top listing everything to fix, with links to each field
  let summary = document.getElementById("errorSummary");
  let list = document.getElementById("errorList");
  if (errors.length === 1) {
    document.getElementById("errorTitle").textContent = "Fix 1 thing before you submit";
  } else {
    document.getElementById("errorTitle").textContent = "Fix " + errors.length + " things before you submit";
  }

  for (let i = 0; i < errors.length; i++) {
    let item = document.createElement("li");
    let link = document.createElement("a");
    link.href = "#" + errors[i].link;
    link.textContent = errors[i].message;
    item.appendChild(link);
    list.appendChild(item);

    // The same message right next to the field
    let fieldError = document.getElementById(errors[i].field + "-error");
    fieldError.textContent = errors[i].message;
    fieldError.hidden = false;
    if (errors[i].field === "problem") {
      document.getElementById("problem-group").classList.add("has-error");
    } else {
      document.getElementById(errors[i].field).setAttribute("aria-invalid", "true");
    }
  }

  summary.hidden = false;
  summary.focus();
}

function clearFieldError(field) {
  document.getElementById(field + "-error").hidden = true;
  if (field === "problem") {
    document.getElementById("problem-group").classList.remove("has-error");
  } else {
    document.getElementById(field).removeAttribute("aria-invalid");
  }
}

function clearErrors() {
  clearFieldError("problem");
  clearFieldError("location");
  clearFieldError("details");
  document.getElementById("errorList").innerHTML = "";
  document.getElementById("errorSummary").hidden = true;
}

// When someone fixes a field, take away its error message
form.oninput = function (event) {
  let field = event.target.name;
  if (field === "problem" || field === "location" || field === "details") {
    clearFieldError(field);
  }
  // "Something else" makes the details box required
  let chosen = form.querySelector('input[name="problem"]:checked');
  if (chosen !== null && chosen.value === "other") {
    document.getElementById("details-label-note").textContent = "(required)";
  } else {
    document.getElementById("details-label-note").textContent = "(optional)";
  }
};

form.onsubmit = function (event) {
  event.preventDefault(); // stop the page from reloading

  let errors = checkForm();
  if (errors.length > 0) {
    showErrors(errors);
    return;
  }

  let chosen = form.querySelector('input[name="problem"]:checked');
  report = {
    number: "PRACTICE-" + Math.floor(1000 + Math.random() * 9000),
    problem: chosen.value,
    location: document.getElementById("location").value.trim(),
    details: document.getElementById("details").value.trim(),
    statusIndex: 0,   // 0 = "Received" (see statuses.js)
    outcome: null     // later: "fixed" or "broken"
  };
  saveReport();
  form.reset();
  document.getElementById("details-label-note").textContent = "(optional)";

  document.getElementById("successNumber").textContent = report.number;
  showView("view-success");
};

document.getElementById("cancelButton").onclick = function () {
  form.reset();
  clearErrors();
  showList();
};


// ---------- View 3: success ----------

document.getElementById("followButton").onclick = showFollow;


// ---------- View 4: follow your report ----------

function showFollow() {
  document.getElementById("followNumber").textContent = report.number;
  showStatus();
  showView("view-follow");
}

function showStatus() {
  let status = STATUSES[report.statusIndex];
  let isClosed = (report.statusIndex === STATUSES.length - 1);

  // The list of updates: done, now, or not yet
  let timeline = document.getElementById("timeline");
  timeline.innerHTML = "";
  for (let i = 0; i < STATUSES.length; i++) {
    let item = document.createElement("li");
    if (i < report.statusIndex) {
      item.className = "is-done";
      item.textContent = "✓ " + STATUSES[i].name + " (done)";
    } else if (i === report.statusIndex) {
      item.className = "is-current";
      item.setAttribute("aria-current", "step");
      item.textContent = "● " + STATUSES[i].name + " (now)";
    } else {
      item.className = "is-later";
      item.textContent = "○ " + STATUSES[i].name + " (not yet)";
    }
    timeline.appendChild(item);
  }

  // What this status means (screen readers announce the update line)
  document.getElementById("updateMessage").textContent = "Status: " + status.name;
  document.getElementById("statusMeans").textContent = status.means;
  document.getElementById("statusNot").textContent = status.notMean;
  document.getElementById("statusYouCan").textContent = status.youCan;

  // At "Closed," swap the Next button for the question
  document.getElementById("nextUpdateButton").hidden = isClosed;
  document.getElementById("nextUpdateNote").hidden = isClosed;
  document.getElementById("closedQuestion").hidden = !isClosed;
  // Show which answer was picked (aria-pressed tells screen readers too)
  document.getElementById("fixedButton").setAttribute("aria-pressed", report.outcome === "fixed");
  document.getElementById("brokenButton").setAttribute("aria-pressed", report.outcome === "broken");
  document.getElementById("outcomeFixed").hidden = (report.outcome !== "fixed");
  document.getElementById("outcomeBroken").hidden = (report.outcome !== "broken");
}

document.getElementById("nextUpdateButton").onclick = function () {
  if (report.statusIndex < STATUSES.length - 1) {
    report.statusIndex = report.statusIndex + 1;
    saveReport();
  }
  showStatus();
  // If we just reached "Closed," move focus to the question
  if (report.statusIndex === STATUSES.length - 1) {
    document.getElementById("fixedButton").focus();
  }
};

function chooseOutcome(outcome) {
  report.outcome = outcome;
  saveReport();
  showStatus();
  let box;
  if (outcome === "fixed") {
    box = document.getElementById("outcomeFixed");
  } else {
    box = document.getElementById("outcomeBroken");
  }
  box.querySelector("h2").focus();
}

document.getElementById("fixedButton").onclick = function () { chooseOutcome("fixed"); };
document.getElementById("brokenButton").onclick = function () { chooseOutcome("broken"); };

document.getElementById("backToListButton").onclick = showList;


// ---------- Start ----------
showList();
