
// ==========================================
// FREMONT FOOTBALL PLAYBOOK
// APPLICATION NAVIGATION
// ==========================================

const pageTitles = {
  dashboard: "Dashboard",
  offense: "Offensive Playbook",
  defense: "Defensive Playbook",
  formations: "Formation Library",
  "coaching-tools": "Coaching Tools",
  "game-planning": "Game Planning",
  designer: "Play Designer",
  "formation-builder": "Formation Builder",
  practice: "Practice Planning",
  management: "Playbook Management"
};

const privatePages = [
  "designer",
  "formation-builder",
  "practice",
  "management"
];

// ==========================================
// PAGE NAVIGATION
// ==========================================

function navigateTo(page) {
  if (!pageTitles[page]) return;

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  document.getElementById("page-title").textContent =
    pageTitles[page];

  if (page === "dashboard") {
    showDashboard();
  } else if (page === "designer") {
    showPlayDesigner();
  } else if (page === "coaching-tools") {
    showCoachingTools();
  } else if (page === "management") {
    showPlaybookManagement();
  } else if (page === "game-planning") {
    showGamePlanning();
  } else {
    showPlaceholder(page);
  }
}

// ==========================================
// DASHBOARD
// ==========================================

function showDashboard() {
  const dashboard = document.getElementById("pageContent");

  dashboard.innerHTML = `
    <div class="welcome-section">
      <div>
        <span class="eyebrow">FOOTBALL COACHING HQ</span>
        <h1>Welcome to the Playbook.</h1>
        <p>
          Your home for offensive concepts, defensive schemes,
          formations, and football preparation.
        </p>
      </div>
    </div>

    <div class="section-heading">
      <h3>Playbooks</h3>
      <span>Explore the system</span>
    </div>

    <div class="dashboard-grid">
      <div class="dashboard-card offense-card"
           data-navigate="offense">
        <div class="card-icon">🏈</div>
        <span class="card-category">OFFENSIVE SYSTEM</span>
        <h3>Offensive Playbook</h3>
        <p>Browse offensive formations, run concepts,
        passing concepts, and plays.</p>
        <span class="card-link">Explore Offense →</span>
      </div>

      <div class="dashboard-card defense-card"
           data-navigate="defense">
        <div class="card-icon">🛡</div>
        <span class="card-category">DEFENSIVE SYSTEM</span>
        <h3>Defensive Playbook</h3>
        <p>Browse defensive fronts, coverages,
        blitzes, and defensive calls.</p>
        <span class="card-link">Explore Defense →</span>
      </div>
    </div>

    <div class="section-heading">
      <h3>Coaching Tools</h3>
      <span>Private coaching workspace</span>
    </div>

    <div class="tools-grid">
      <div class="tool-card" data-navigate="designer">
        <span>✎</span>
        <h4>Play Designer</h4>
        <p>Create and diagram football plays.</p>
      </div>

      <div class="tool-card" data-navigate="formations">
        <span>▦</span>
        <h4>Formation Library</h4>
        <p>Build and organize formations.</p>
      </div>

      <div class="tool-card" data-navigate="practice">
        <span>▤</span>
        <h4>Practice Planning</h4>
        <p>Organize practice activities.</p>
      </div>

      <div class="tool-card" data-navigate="management">
        <span>⚙</span>
        <h4>Playbook Management</h4>
        <p>Manage your football system.</p>
      </div>
    </div>

    <div class="section-heading">
      <h3>Recently Added Plays</h3>
      <span>Latest additions to the playbook</span>
    </div>

    <div class="empty-state">
      <div>🏈</div>
      <h3>No plays added yet</h3>
      <p>Your saved plays will appear here.</p>
    </div>
  `;
}

// ==========================================
// PLAY DESIGNER
// ==========================================


function showPlayDesigner() {
  const content = document.getElementById("pageContent");

  content.innerHTML = `
    <div class="welcome-section">
      <div>
        <span class="eyebrow">COACHING WORKSPACE</span>
        <h1>Play Designer</h1>
        <p>Build and diagram Fremont Tigers football plays.</p>
      </div>
    </div>

    <div class="designer-toolbar">
      <div class="toolbar-group">
        <label for="field-size">Field Template</label>
        <select id="field-size">
          <option value="30">30-Yard Template</option>
        </select>
      </div>

      <div class="toolbar-group">
        <label for="snap-grid">Snap to Grid</label>
        <select id="snap-grid">
          <option value="off">Off</option>
          <option value="1" selected>1 Yard</option>
          <option value="0.5">Half Yard</option>
          <option value="0.25">Quarter Yard</option>
        </select>
      </div>
    </div>

    <div class="field-designer-container">
      <div id="football-field" class="football-field"></div>
    </div>
  `;

  document.getElementById("field-size").addEventListener(
    "change",
    renderFootballField
  );

  renderFootballField();
}

// ==========================================
// FOOTBALL FIELD RENDERER
// ==========================================


function renderFootballField() {
  const field = document.getElementById("football-field");

  if (!field) return;

  const fieldWidth = 53.333;
  const fieldLength = 30;

  let markings = "";

  for (let y = 0; y <= fieldLength; y++) {

    // Main yard lines every 5 yards
    if (y % 5 === 0) {
      markings += `
        <line x1="0" y1="${y}"
              x2="${fieldWidth}" y2="${y}"
              stroke="#242424"
              stroke-width="0.09"
              opacity="0.85"/>
      `;
    }

    // Hash marks every yard
    markings += `
      <line x1="13.333" y1="${y - 0.18}"
            x2="13.333" y2="${y + 0.18}"
            stroke="#888888" stroke-width="0.08"/>

      <line x1="40" y1="${y - 0.18}"
            x2="40" y2="${y + 0.18}"
            stroke="#888888" stroke-width="0.08"/>
    `;
  }

  field.innerHTML = `
    <svg
      viewBox="0 0 ${fieldWidth} ${fieldLength}"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="30 yard football field">

      <rect x="0" y="0"
            width="${fieldWidth}"
            height="${fieldLength}"
            fill="#ffffff"/>

      <rect x="0" y="0"
            width="${fieldWidth}"
            height="${fieldLength}"
            fill="none"
            stroke="#242424"
            stroke-width="0.2"/>

      ${markings}

    </svg>
  `;
}



// ==========================================
// PLACEHOLDER PAGES
// ==========================================

function showPlaceholder(page) {
  const content = document.getElementById("pageContent");
  const isPrivate = privatePages.includes(page);

  content.innerHTML = `
    <div class="welcome-section">
      <div>
        <span class="eyebrow">
          ${isPrivate ? "COACHING WORKSPACE" : "PLAYBOOK"}
        </span>

        <h1>${pageTitles[page]}</h1>

        <p>
          ${isPrivate
            ? "This coaching tool will be available in the private coaching workspace."
            : "This section will contain your Fremont Tigers football resources."
          }
        </p>
      </div>
    </div>

    <div class="empty-state">
      <div>🏈</div>
      <h3>Coming Soon</h3>
      <p>We're building this section of the football playbook.</p>
    </div>
  `;
}


// ==========================================
// COACHING TOOLS DASHBOARD
// ==========================================

function showCoachingTools() {
  const content = document.getElementById("pageContent");

  content.innerHTML = `
    <div class="welcome-section">
      <div>
        <span class="eyebrow">PRIVATE STAFF WORKSPACE</span>
        <h1>Coaching Tools</h1>
        <p>
          Manage your football program, organize your team,
          and prepare for game day.
        </p>
      </div>
    </div>

    <div class="section-heading">
      <h3>Team Operations</h3>
      <span>Staff resources</span>
    </div>

    <div class="tools-grid">

      <div class="tool-card" data-navigate="management">
        <span>📚</span>
        <h4>Playbook Management</h4>
        <p>Organize offensive and defensive plays.</p>
      </div>

      <div class="tool-card" data-navigate="game-planning">
        <span>🏈</span>
        <h4>Game Planning</h4>
        <p>Prepare weekly game plans and scouting notes.</p>
      </div>

      <div class="tool-card">
        <span>📝</span>
        <h4>Team Notes</h4>
        <p>Keep staff notes and coaching information.</p>
      </div>

      <div class="tool-card" data-navigate="formation-builder">
        <span>▦</span>
        <h4>Formation Builder</h4>
        <p>Create and organize reusable formations.</p>
      </div>

      <div class="tool-card" data-navigate="designer">
        <span>✎</span>
        <h4>Play Designer</h4>
        <p>Create and diagram football plays.</p>
      </div>

    </div>
  `;
}


// ==========================================
// PLAYBOOK MANAGEMENT
// ==========================================

function showPlaybookManagement() {
  const content = document.getElementById("pageContent");

  content.innerHTML = `
    <div class="welcome-section">
      <div>
        <span class="eyebrow">PRIVATE COACHING WORKSPACE</span>
        <h1>Playbook Management</h1>
        <p>
          Organize, manage, and publish the Fremont Tigers
          offensive and defensive playbooks.
        </p>
      </div>
    </div>

    <div class="section-heading">
      <h3>Manage Your Playbooks</h3>
      <span>Team playbook organization</span>
    </div>

    <div class="dashboard-grid">

      <div class="dashboard-card offense-card">
        <div class="card-icon">🏈</div>
        <span class="card-category">OFFENSIVE SYSTEM</span>
        <h3>Offensive Playbook</h3>
        <p>
          Manage offensive formations, run concepts,
          passing concepts, and individual plays.
        </p>
        <span class="card-link">Offensive Play Management</span>
      </div>

      <div class="dashboard-card defense-card">
        <div class="card-icon">🛡</div>
        <span class="card-category">DEFENSIVE SYSTEM</span>
        <h3>Defensive Playbook</h3>
        <p>
          Manage defensive fronts, coverages,
          blitz packages, and individual calls.
        </p>
        <span class="card-link">Defensive Play Management</span>
      </div>

    </div>

    <div class="section-heading">
      <h3>Playbook Organization</h3>
      <span>Management tools</span>
    </div>

    <div class="tools-grid">

      <div class="tool-card">
        <span>▦</span>
        <h4>Formation Organization</h4>
        <p>Group plays by offensive and defensive formations.</p>
      </div>

      <div class="tool-card">
        <span>🏷</span>
        <h4>Play Categories</h4>
        <p>Organize plays by run, pass, coverage, and concept.</p>
      </div>

      <div class="tool-card">
        <span>🌐</span>
        <h4>Publishing</h4>
        <p>Control which plays are available in the public playbook.</p>
      </div>

    </div>

    <div class="section-heading">
      <h3>Playbook Activity</h3>
      <span>Current status</span>
    </div>

    <div class="empty-state">
      <div>📚</div>
      <h3>No plays managed yet</h3>
      <p>
        Your organized plays and playbook activity
        will appear here.
      </p>
    </div>
  `;
}


// ==========================================
// GAME PLANNING
// ==========================================

function showGamePlanning() {
  const content = document.getElementById("pageContent");

  content.innerHTML = `
    <div class="welcome-section">
      <div>
        <span class="eyebrow">PRIVATE COACHING WORKSPACE</span>
        <h1>Game Planning</h1>
        <p>
          Prepare for upcoming opponents, organize scouting
          information, and develop your weekly game plan.
        </p>
      </div>
    </div>

    <div class="section-heading">
      <h3>Weekly Preparation</h3>
      <span>Opponent scouting</span>
    </div>

    <div class="tools-grid">

      <div class="tool-card">
        <span>🔎</span>
        <h4>Opponent Scouting</h4>
        <p>Record opponent tendencies, strengths, and weaknesses.</p>
      </div>

      <div class="tool-card">
        <span>🏈</span>
        <h4>Offensive Game Plan</h4>
        <p>Organize offensive concepts and weekly play selections.</p>
      </div>

      <div class="tool-card">
        <span>🛡</span>
        <h4>Defensive Game Plan</h4>
        <p>Organize defensive fronts, coverages, and adjustments.</p>
      </div>

      <div class="tool-card">
        <span>📋</span>
        <h4>Special Teams</h4>
        <p>Organize kickoff, punt, return, and field goal plans.</p>
      </div>

    </div>

    <div class="section-heading">
  <h3>Opponent Scouting</h3>
  <span>Weekly opponent information</span>
</div>

<div class="scouting-form-card">
  <form id="scoutingForm">

    <div class="form-grid">

      <div class="form-group">
        <label for="opponentName">Opponent Name</label>
        <input
          type="text"
          id="opponentName"
          placeholder="Enter opponent name"
          required
        >
      </div>

      <div class="form-group">
        <label for="gameDate">Game Date</label>
        <input
          type="date"
          id="gameDate"
          required
        >
      </div>

      <div class="form-group">
        <label for="opponentRecord">Opponent Record</label>
        <input
          type="text"
          id="opponentRecord"
          placeholder="Example: 5-2"
        >
      </div>

      <div class="form-group">
        <label for="opponentOffense">Offensive System</label>
        <select id="opponentOffense">
          <option value="">Select offense</option>
          <option>Spread</option>
          <option>Air Raid</option>
          <option>Wing-T</option>
          <option>Power I</option>
          <option>Pro Style</option>
          <option>Flexbone</option>
          <option>Multiple</option>
          <option>Unknown</option>
        </select>
      </div>

      <div class="form-group">
        <label for="opponentDefense">Defensive System</label>
        <select id="opponentDefense">
          <option value="">Select defense</option>
          <option>4-3</option>
          <option>3-4</option>
          <option>4-2-5</option>
          <option>3-3-5</option>
          <option>5-2</option>
          <option>Multiple</option>
          <option>Unknown</option>
        </select>
      </div>

      <div class="form-group full-width">
        <label for="scoutingNotes">Scouting Notes</label>
        <textarea
          id="scoutingNotes"
          rows="5"
          placeholder="Enter opponent tendencies, strengths, weaknesses, and other observations..."
        ></textarea>
      </div>

    </div>

    <button type="submit" class="primary-button">
      Save Scouting Report
    </button>

  </form>
</div>
  `;
}


// ==========================================
// CLICK EVENTS
// ==========================================

document.addEventListener("click", function(event) {
  const navButton = event.target.closest("[data-page]");

  if (navButton) {
    navigateTo(navButton.dataset.page);
    return;
  }

  const navigationCard = event.target.closest("[data-navigate]");

  if (navigationCard) {
    navigateTo(navigationCard.dataset.navigate);
  }
});

// ==========================================
// INITIALIZE APPLICATION
// ==========================================

document.addEventListener("DOMContentLoaded", function() {
  navigateTo("dashboard");
});
