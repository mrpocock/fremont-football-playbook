
// ==========================================
// FREMONT FOOTBALL PLAYBOOK
// APPLICATION NAVIGATION
// ==========================================

const pageTitles = {
  dashboard: "Dashboard",
  offense: "Offensive Playbook",
  defense: "Defensive Playbook",
  formations: "Formation Library",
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

  // Update active navigation item
  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  // Update page title
  document.getElementById("page-title").textContent =
    pageTitles[page];

  // Update page content
  if (page === "dashboard") {
    showDashboard();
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
        <p>
          Browse offensive formations, run concepts,
          passing concepts, and plays.
        </p>
        <span class="card-link">Explore Offense →</span>
      </div>

      <div class="dashboard-card defense-card"
           data-navigate="defense">
        <div class="card-icon">🛡</div>
        <span class="card-category">DEFENSIVE SYSTEM</span>
        <h3>Defensive Playbook</h3>
        <p>
          Browse defensive fronts, coverages,
          blitzes, and defensive calls.
        </p>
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
      <p>
        We're building this section of the football playbook.
      </p>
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
