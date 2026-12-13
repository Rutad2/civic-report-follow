// =====================================
// After You Report It – script.js
// Turns the list of 5 steps into a step-by-step tracker.
// If this file doesn't load, all 5 steps still show as a normal list.
// =====================================

let steps = document.querySelectorAll(".step");
let progress = document.getElementById("trackerProgress");
let buttons = document.getElementById("trackerButtons");
let backButton = document.getElementById("backButton");
let nextButton = document.getElementById("nextButton");

let current = 0; // which step is showing (0 = Step 1)

function showStep() {
  // Hide every step, then show only the current one
  for (let i = 0; i < steps.length; i++) {
    steps[i].hidden = true;
  }
  steps[current].hidden = false;

  // "Step 2 of 5" text (screen readers announce it too)
  progress.textContent = "Step " + (current + 1) + " of " + steps.length;

  // No going back from the first step
  backButton.disabled = (current === 0);

  // On the last step, the Next button starts over
  if (current === steps.length - 1) {
    nextButton.textContent = "Start over ↺";
  } else {
    nextButton.textContent = "Next →";
  }
}

nextButton.onclick = function () {
  if (current === steps.length - 1) {
    current = 0;
  } else {
    current = current + 1;
  }
  showStep();
};

backButton.onclick = function () {
  if (current > 0) {
    current = current - 1;
  }
  showStep();
};

// Start: show the progress text and buttons, then show Step 1
progress.hidden = false;
buttons.hidden = false;
document.getElementById("tracker").classList.add("is-interactive");
showStep();
