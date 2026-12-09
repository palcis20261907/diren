/* 
   COINQUESTs
   TABLE OF CONTENTS
   A. SHARED HELPERS (used by several pages)
      1. Storage (load / save)
      2. Date helpers
      3. Formatting & safety
      4. Goal helpers
   B. PAGES
      1. Goal Setup      (goal-setup.html)
      2. My Goals        (my-goals.html)
      3. Goal Tracker    (goal-tracker.html)
      4. Challenges      (challenges.html) 
      5. Recommendation  (recommendation.html)
      6. About Us        (about.html)       

    */



   //A. SHARED HELPERS

/* A1. Storage
   Saved shape: { goals: [], allowance: 0, savingDays: [] }*/
const STORAGE_KEY = "coinquestData";

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { goals: [], allowance: 0, savingDays: [] };
  } catch {
    return { goals: [], allowance: 0, savingDays: [] };
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/*A2. Date helpers
   Dates are stored as "YYYY-MM-DD" text, e.g. "2026-11-18"*/
function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function todayKey() {
  return dateKey(new Date());
}

//A3. Formatting & safety

/* 1500 -> "₱1,500" */
const money = n => "₱" + Number(n || 0).toLocaleString("en-PH", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

//Stops user-typed text from being read as HTML
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

//A4. Goal helpers

//Uses ?id=... from the URL, or falls back to the first goal.
function selectedGoal(data) {
  const id = new URLSearchParams(location.search).get("id");
  return data.goals.find(g => g.id === id) || data.goals[0] || null;
}

//A goal is reached once savings meet or pass the target.
function isGoalReached(goal) {
  return goal.target > 0 && Number(goal.saved || 0) >= goal.target;
}

//Deletes a goal. Saving days (the streak) are kept.
function removeGoal(id) {
  const data = loadData();
  data.goals = data.goals.filter(g => g.id !== id);
  saveData(data);
}


//B. PAGES

/*
   B1. GOAL SETUP PAGE  (goal-setup.html)
   Saves a new goal + weekly allowance, then opens My Goals.
*/
const goalForm = document.getElementById("goal-form");

if (goalForm) {
  goalForm.addEventListener("submit", e => {
    e.preventDefault();

    // Read the form
    const name = document.getElementById("goal-name").value.trim();
    const target = Number(document.getElementById("goal-target").value);
    const allowance = Number(document.getElementById("weekly-allowance").value || 0);
    if (!name || target <= 0) { return; }

    // Create and save the goal
    const data = loadData();
    const goal = {
      id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
      name,
      target,
      saved: 0,
      deposits: [],
      created: todayKey()
    };
    data.goals.push(goal);
    data.allowance = allowance;
    saveData(data);

    // Confirm, then go to My Goals
    document.getElementById("goal-message").textContent = "Your goal has been saved! Opening My Goals…";
    setTimeout(() => location.href = "my-goals.html", 550);
  });
}


/*
   B2. MY GOALS PAGE  (my-goals.html)
   Lists every saved goal; each name links to its own tracker.
   A goal that has reached its target can be removed.
*/
const goalsList = document.getElementById("goals-list");

if (goalsList) {

  // Draw the list
  const renderGoals = () => {
    const data = loadData();

    if (!data.goals.length) {
      // No goals yet
      goalsList.innerHTML = '<div class="empty-state">You have no savings goals yet. Create your first goal to begin your quest.</div>';
      return;
    }

    // One card per goal
    goalsList.innerHTML = data.goals.map((g, i) => {
      const pct = Math.min(100, g.target ? g.saved / g.target * 100 : 0);
      const reached = isGoalReached(g);

      // Only goals that reached their target get a Remove button
      const reachedBlock = reached
        ? `<div class="goal-reached"><span class="goal-reached-text">✓ Goal reached!</span><button type="button" class="button button-outline button-small remove-goal" data-id="${escapeHTML(g.id)}">Remove goal</button></div>`
        : "";

      return `<article class="goal-item${reached ? " reached" : ""}"><div class="goal-icon">${i % 2 ? "✦" : "₱"}</div><div><a href="goal-tracker.html?id=${encodeURIComponent(g.id)}">${escapeHTML(g.name)}</a><small>${money(g.saved)} of ${money(g.target)} · ${Math.round(pct)}%</small><div class="mini-progress"><span style="width:${pct}%"></span></div>${reachedBlock}</div><div class="amount">${money(Math.max(0, g.target - g.saved))}<small>remaining</small></div></article>`;
    }).join("");
  };
  renderGoals();

  // Remove a reached goal (asks first)
  goalsList.addEventListener("click", e => {
    const button = e.target.closest(".remove-goal");
    if (!button) return;

    const goal = loadData().goals.find(g => g.id === button.dataset.id);
    if (!goal || !isGoalReached(goal)) return;
    if (!confirm(`Remove "${goal.name}"? This cannot be undone.`)) return;

    removeGoal(goal.id);
    renderGoals();
  });
}


/* 
   B3. GOAL TRACKER PAGE  (goal-tracker.html)
   Shows progress for the selected goal and logs new savings.
   Once the goal is reached, the user can remove it.
*/
const trackerTitle = document.getElementById("tracker-title");

if (trackerTitle) {
  const data = loadData();
  const goal = selectedGoal(data);
  const form = document.getElementById("deposit-form");

  if (!goal) {
    // No goal yet: invite the user to create one
    trackerTitle.textContent = "No Goal Selected";
    document.getElementById("tracker-goal-tag").textContent = "START YOUR QUEST";
    form.hidden = true;
    document.querySelector(".progress-card").innerHTML = '<p>Create a savings goal first, then return here to track your progress.</p><a class="button button-purple" href="goal-setup.html">Create a Goal</a>';
  } else {
    // Goal found: show its progress
    document.getElementById("tracker-goal-tag").textContent = goal.name;
    trackerTitle.textContent = "Goal Tracker";

    // Refresh the numbers and bars on screen
    const update = () => {
      const pct = Math.min(100, goal.target ? goal.saved / goal.target * 100 : 0);
      document.getElementById("saved-total").textContent = money(goal.saved);
      document.getElementById("remaining-total").textContent = money(Math.max(0, goal.target - goal.saved));
      document.getElementById("progress-percent").textContent = Math.round(pct) + "%";
      document.getElementById("progress-fill").style.width = pct + "%";
      document.getElementById("progress-line").style.width = Math.max(8, pct) + "%";

      // Show the "Remove goal" panel only once the goal is reached
      document.getElementById("goal-reached").hidden = !isGoalReached(goal);
    };
    update();

    // --- Remove a reached goal (asks first, then returns to My Goals)
    document.getElementById("remove-goal").addEventListener("click", () => {
      if (!isGoalReached(goal)) return;
      if (!confirm(`Remove "${goal.name}"? This cannot be undone.`)) return;

      removeGoal(goal.id);
      location.href = "my-goals.html";
    });

    // Add savings
    form.addEventListener("submit", e => {
      e.preventDefault();

      const amount = Number(document.getElementById("deposit-amount").value);
      if (amount <= 0) return;

      // Re-read saved data so we never overwrite newer changes
      const fresh = loadData();
      const current = fresh.goals.find(g => g.id === goal.id);
      if (!current) return;

      // Add the deposit to the goal
      current.saved = Number(current.saved || 0) + amount;
      current.deposits = current.deposits || [];
      current.deposits.push({ amount, date: todayKey() });

      // Record today as a saving day (used by the streak on Challenges)
      fresh.savingDays = [...new Set([...(fresh.savingDays || []), todayKey()])].sort();
      saveData(fresh);

      // Update the screen
      goal.saved = current.saved;
      update();
      document.getElementById("deposit-message").textContent = "Savings added! Today's streak day is now lit.";
      document.getElementById("deposit-amount").value = "";
    });
  }
}


/*
   B4. CHALLENGES PAGE  (challenges.html)
   Draws the last 7 days and counts the current saving streak.
*/
const streakDays = document.getElementById("streak-days");

if (streakDays) {
  const data = loadData();
  const savedDays = new Set(data.savingDays || []);
  const today = new Date();

  // Last 7 days (oldest -> today)
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = dateKey(d);
    days.push({
      key,
      label: d.toLocaleDateString("en", { weekday: "short" }),
      date: d.getDate(),
      lit: savedDays.has(key)
    });
  }

  streakDays.innerHTML = days.map(d =>
    `<div class="streak-day ${d.lit ? "lit" : ""}"><span class="day-dot">${d.lit ? "✓" : "·"}</span><small>${d.label} ${d.date}</small></div>`
  ).join("");

  // --- Current streak: count back from today ---
  // (if today isn't saved yet, the streak can still continue from yesterday)
  const sorted = [...savedDays].sort();
  let current = 0;
  let cursor = new Date();

  while (true) {
    const key = dateKey(cursor);

    if (savedDays.has(key)) {
      current++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (current === 0) {
      cursor.setDate(cursor.getDate() - 1);
      const yesterday = dateKey(cursor);
      if (savedDays.has(yesterday)) {
        current++;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    } else {
      break;
    }
  }

  //Show the totals
  document.getElementById("streak-count").textContent = current;
  document.getElementById("streak-total").textContent = sorted.length;
  document.getElementById("streak-caption").textContent = sorted.length
    ? "Each highlighted day means you logged at least one savings contribution."
    : "No saving days yet. Add any amount on the Goal Tracker page to light up today.";
}


/*
   B5. RECOMMENDATION PAGE  (recommendation.html)
   Suggests saving 1%, 5% and 10% of the allowance left today.
*/
const recommendForm = document.getElementById("recommend-form");

if (recommendForm) {
  recommendForm.addEventListener("submit", e => {
    e.preventDefault();

    const amount = Number(document.getElementById("remaining-allowance").value);
    if (amount < 0) return;

    // 1%, 5%, 10% of the amount (rounded to 2 decimals)
    const values = [1, 5, 10].map(p => Math.round(amount * p) / 100);

    // The middle option (5%) is highlighted
    document.getElementById("recommend-results").innerHTML = values.map((v, i) =>
      `<div class="recommend-option ${i === 1 ? "selected" : ""}"><small>${[1, 5, 10][i]}%</small><strong>${money(v)}</strong></div>`
    ).join("");
  });
}


/*
   B6. ABOUT US PAGE  (about.html)
   Help / comments form (demo only — nothing is sent to a server).
*/
const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("feedback-message").textContent = "Thank you for your feedback! I love you";      
    feedbackForm.reset();
  });
}
