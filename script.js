document.addEventListener("DOMContentLoaded", () => {
  const searchLink  = document.getElementById("searchLink");
  const searchBox   = document.getElementById("searchBox");
  const searchInput = document.getElementById("searchInput");
  const searchBtn   = document.getElementById("searchBtn");
  const clearBtn    = document.getElementById("clearBtn");
  const gamesBtn    = document.getElementById("gamesBtn");
  const homeBtn     = document.getElementById("homeBtn"); // make sure <a id="homeBtn">
  const appCards    = document.querySelectorAll(".app-card");
  const appGrid     = document.querySelector(".app-grid");
  const loadingSpinner = document.getElementById("loadingSpinner");

  // "No results" message
  const noResultsMsg = document.createElement("p");
  noResultsMsg.textContent = "❌ No results found";
  noResultsMsg.style.display = "none";
  noResultsMsg.style.textAlign = "center";
  noResultsMsg.style.color = "red";
  noResultsMsg.style.fontSize = "18px";
  appGrid.parentNode.insertBefore(noResultsMsg, appGrid.nextSibling);

  // ✅ Show loading spinner
  function showLoading() {
    loadingSpinner.style.display = "block";
  }
  function hideLoading() {
    loadingSpinner.style.display = "none";
  }

  // ✅ Show all apps
  function showAllApps() {
    appCards.forEach(card => card.style.display = "block");
    noResultsMsg.style.display = "none";
  }

  // ✅ General search (checks h3 + p)
  function searchApps(q) {
    showLoading();
    setTimeout(() => {
      let found = false;
      appCards.forEach(card => {
        const title = card.querySelector("h3")?.innerText.toLowerCase() || "";
        const category = card.querySelector("p")?.innerText.toLowerCase() || "";
        if (title.includes(q) || category.includes(q)) {
          card.style.display = "block";
          found = true;
        } else {
          card.style.display = "none";
        }
      });
      noResultsMsg.style.display = found ? "none" : "block";
      hideLoading();
    }, 600);
  }

  // ✅ Games filter
  function filterGames() {
    showLoading();
    setTimeout(() => {
      let found = false;
      appCards.forEach(card => {
        const category = card.querySelector("p")?.innerText.toLowerCase() || "";
        if (category.includes("games")) {
          card.style.display = "block";
          found = true;
        } else {
          card.style.display = "none";
        }
      });
      noResultsMsg.style.display = found ? "none" : "block";
      hideLoading();
    }, 600);
  }

  // ✅ Toggle search bar
  searchLink.addEventListener("click", (e) => {
    e.preventDefault();
    searchBox.style.display = (searchBox.style.display === "none") ? "flex" : "none";
    if (searchBox.style.display === "flex") {
      searchInput.focus();
    } else {
      searchInput.value = "";
      showAllApps();
    }
  });

  // ✅ Search button
  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    searchApps(searchInput.value.toLowerCase().trim());
  });

  // ✅ Enter key search
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchApps(searchInput.value.toLowerCase().trim());
  });

  // ✅ Clear button
  clearBtn.addEventListener("click", (e) => {
    e.preventDefault();
    searchInput.value = "";
    showAllApps();
  });

  // ✅ Games button
  gamesBtn.addEventListener("click", (e) => {
    e.preventDefault();
    filterGames();
  });

  // ✅ Home button (reset)
  homeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    searchInput.value = "";
    showAllApps();
  });

  // ✅ Installing animation
  document.querySelectorAll(".install-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const link = btn.getAttribute("href");

      btn.textContent = "Installing...";
      btn.disabled = true;
      btn.style.background = "#ffcc00"; // yellow while installing

      setTimeout(() => {
        btn.textContent = "Installed ✅";
        btn.style.background = "#00cc66"; // green after installed
      }, 1500);

      setTimeout(() => {
        window.open(link, "_blank"); // open download
      }, 2000);
    });
  });
});
