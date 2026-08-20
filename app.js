/* =========================================
   EcoLoop Prototype
   Front-end demo only
========================================= */


/* =========================================
   GLOBAL STATE
========================================= */

const state = {
  currentPage: "dashboard",

  wasteType: "Paper",

  points: 840,

  contribution: 42.6,

  notifications: 3
};



/* =========================================
   HELPERS
========================================= */

function $(selector) {
  return document.querySelector(selector);
}


function $$(selector) {
  return [...document.querySelectorAll(selector)];
}


function showToast(message) {

  const toast = $("#toast");

  if (!toast) return;

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(window.toastTimeout);

  window.toastTimeout = setTimeout(() => {

    toast.classList.remove("show");

  }, 2800);
}



/* =========================================
   PAGE NAVIGATION
========================================= */

function openPage(pageName) {

  const target = document.getElementById(pageName);

  if (!target) {

    showToast("Page not found.");

    return;
  }


  /* Hide all pages */

  $$(".page").forEach(page => {

    page.classList.remove("active");

  });


  /* Show selected page */

  target.classList.add("active");


  /* Update sidebar */

  $$(".nav-item").forEach(item => {

    item.classList.remove("active");

    if (item.dataset.page === pageName) {

      item.classList.add("active");

    }

  });


  state.currentPage = pageName;


  /* Close mobile menu */

  const sidebar = $("#sidebar");

  if (sidebar) {

    sidebar.classList.remove("open");

  }


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}



/* =========================================
   LOGIN
========================================= */

function login() {

  const email = $("#email").value.trim();

  const password = $("#password").value.trim();


  if (!email || !password) {

    showToast("Please enter your email and password.");

    return;
  }


  $("#loginScreen").classList.add("hidden");

  $("#app").classList.remove("hidden");


  showToast("Welcome to EcoLoop.");
}



/* =========================================
   LOGOUT
========================================= */

function logout() {

  $("#app").classList.add("hidden");

  $("#loginScreen").classList.remove("hidden");

  showToast("You have been logged out.");

}



/* =========================================
   NAVIGATION EVENTS
========================================= */

function setupNavigation() {


  /* Sidebar */

  $$(".nav-item").forEach(button => {

    button.addEventListener("click", () => {

      const page = button.dataset.page;

      openPage(page);

    });

  });


  /* Internal buttons */

  $$("[data-page-link]").forEach(button => {

    button.addEventListener("click", () => {

      const page = button.dataset.pageLink;

      openPage(page);

    });

  });


  /* Mobile menu */

  $("#mobileMenu").addEventListener("click", () => {

    $("#sidebar").classList.toggle("open");

  });


  /* Login */

  $("#loginButton").addEventListener("click", login);


  /* Logout */

  $("#logoutButton").addEventListener("click", logout);


  /* Password Enter */

  $("#password").addEventListener("keydown", event => {

    if (event.key === "Enter") {

      login();

    }

  });


  /* Notifications */

  $("#notification").addEventListener("click", () => {

    showToast(
      `${state.notifications} new EcoLoop notifications.`
    );

  });

}



/* =========================================
   SEARCH
========================================= */

function setupSearch() {

  const input = $("#searchInput");

  input.addEventListener("keydown", event => {

    if (event.key !== "Enter") return;


    const query = input.value
      .toLowerCase()
      .trim();


    if (!query) {

      showToast("Type something to search.");

      return;
    }


    const pages = {

      dashboard: [
        "dashboard",
        "home",
        "overview"
      ],

      collection: [
        "collection",
        "collect",
        "waste"
      ],

      ai: [
        "ai",
        "artificial intelligence",
        "classifier"
      ],

      team: [
        "team",
        "members"
      ],

      leaderboard: [
        "leaderboard",
        "ranking",
        "rank"
      ],

      process: [
        "process",
        "circular",
        "recycling"
      ],

      impact: [
        "impact",
        "kpi",
        "environment"
      ],

      admin: [
        "admin",
        "system",
        "monitoring"
      ]

    };


    let result = null;


    for (const page in pages) {

      if (
        pages[page].some(keyword =>
          query.includes(keyword)
        )
      ) {

        result = page;

        break;

      }

    }


    if (result) {

      openPage(result);

      showToast(
        `Opened ${result}.`
      );

    } else {

      showToast(
        "Try Dashboard, Collection, AI, Team or Impact."
      );

    }

  });

}



/* =========================================
   COLLECTION
========================================= */

function setupCollection() {


  const choices = $$("#wasteChoices .choice");


  choices.forEach(choice => {

    choice.addEventListener("click", () => {


      /* Remove active */

      choices.forEach(button => {

        button.classList.remove("active");

      });


      /* Activate */

      choice.classList.add("active");


      /* Save type */

      state.wasteType =
        choice.dataset.type;


      showToast(
        `${state.wasteType} selected.`
      );

    });

  });



  /* Upload */

  $("#upload").addEventListener("click", () => {

    showToast(
      "Demo upload area — connect your real uploader here."
    );

  });



  /* Submit */

  $("#submitCollection").addEventListener(
    "click",
    submitCollection
  );

}



/* =========================================
   SUBMIT COLLECTION
========================================= */

function submitCollection() {

  const weightInput = $("#weight");

  const team = $("#teamSelect").value;

  const weight = Number(
    weightInput.value
  );


  if (!weight || weight <= 0) {

    showToast(
      "Enter a valid collection weight."
    );

    return;
  }


  /* Calculate points */

  const earnedPoints =
    Math.round(weight * 10);


  /* Update state */

  state.points += earnedPoints;

  state.contribution += weight;


  /* Message */

  const success = $("#successMessage");

  success.classList.remove("hidden");

  success.innerHTML = `
    ✓ Collection submitted successfully.
    <strong>
      +${earnedPoints} Eco Points
    </strong>
    added to ${team}.
  `;


  showToast(
    `${weight.toFixed(1)} KG ${state.wasteType} recorded.`
  );


  /* Update dashboard numbers */

  updateDashboardStats();

}



/* =========================================
   UPDATE DASHBOARD
========================================= */

function updateDashboardStats() {

  const statCards =
    $$(".stat-card");


  if (statCards.length < 2) return;


  /* Contribution */

  const contribution =
    statCards[0].querySelector("strong");


  if (contribution) {

    contribution.innerHTML =
      `${state.contribution.toFixed(1)}
       <small>KG</small>`;

  }


  /* Points */

  const points =
    statCards[1].querySelector("strong");


  if (points) {

    points.textContent =
      state.points;

  }

}



/* =========================================
   AI CLASSIFIER
========================================= */

function setupAI() {

  $("#analyzeButton").addEventListener(
    "click",
    analyzeWaste
  );

}



/* =========================================
   AI DEMO
========================================= */

function analyzeWaste() {

  const result = $("#aiResult");


  result.innerHTML = `

    <div class="ai-result-box">

      <div class="eyebrow">
        AI CLASSIFICATION COMPLETE
      </div>


      <div class="confidence">
        96.4%
      </div>


      <div class="result-type">
        PAPER
      </div>


      <div class="result-description">
        High-confidence classification
      </div>


      <div class="result-meta">

        <div>

          <small>
            Material quality
          </small>

          <strong>
            Clean
          </strong>

        </div>


        <div>

          <small>
            Recommended stream
          </small>

          <strong>
            Paper
          </strong>

        </div>


        <div>

          <small>
            Collection point
          </small>

          <strong>
            CP-03
          </strong>

        </div>


        <div>

          <small>
            Confidence
          </small>

          <strong>
            96.4%
          </strong>

        </div>

      </div>


      <button
        class="btn btn-primary btn-full"
        id="useAIResult"
        style="margin-top:14px"
      >
        Use recommendation
      </button>

    </div>

  `;


  $("#useAIResult").addEventListener(
    "click",
    () => {

      openPage("collection");

      showToast(
        "AI recommendation applied: Paper → CP-03."
      );

    }
  );


  showToast(
    "AI classification completed."
  );

}



/* =========================================
   ADMIN
========================================= */

function setupAdmin() {

  $$(".verify").forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const row =
          button.parentElement;


        button.textContent =
          "Verified";


        button.disabled =
          true;


        row.style.opacity =
          "0.55";


        showToast(
          "Collection verified successfully."
        );

      }
    );

  });

}



/* =========================================
   INITIALIZATION
========================================= */

function init() {

  setupNavigation();

  setupSearch();

  setupCollection();

  setupAI();

  setupAdmin();

}



/* =========================================
   START
========================================= */

document.addEventListener(
  "DOMContentLoaded",
  init
);