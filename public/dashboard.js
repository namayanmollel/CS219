// =========================================================
// STEP 13 — Dashboard: menu (Step 5) + only for signed-in users (Step 11)
// =========================================================

// ---------- 1. NEW in Step 11: are we signed in? ----------
// login.js saved a token in localStorage. No token = not signed in.
const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "index.html";
}

// Helper: talk to our server and attach the token.
// Example: await apiRequest("GET", "/api/me")
async function apiRequest(method, url, data) {
  const options = {
    method: method,
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    }
  };
  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);

  // 401 means "I don't know this token" -> sign in again
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "index.html";
  }
  return await response.json();
}

// ---------- 2. Find the elements we need ----------
const navButtons = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");
const mobileMenu = document.getElementById("mobile-menu");
const signOutButtons = document.querySelectorAll(".signout-button");

const pageInfo = {
  dashboard: { title: "Dashboard", subtitle: "Here is your schedule for today." },
  appointments: { title: "Appointments", subtitle: "View and manage your scheduled meetings." },
  availability: { title: "Availability", subtitle: "Set the days and times when people can book you." },
  settings: { title: "Settings", subtitle: "Update your basic account information." }
};

// ---------- 3. The menu (same as Step 5) ----------
function showPage(pageName) {
    document.getElementById("topbar-new-button").style.display =
    pageName === "dashboard" ? "" : "none";
    sessionStorage.setItem("currentPage", pageName);
  pages.forEach(function (page) {
    page.classList.remove("active");
  });
  document.getElementById(pageName + "-page").classList.add("active");

  navButtons.forEach(function (button) {
    if (button.dataset.page === pageName) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });

  pageTitle.textContent = pageInfo[pageName].title;
  pageSubtitle.textContent = pageInfo[pageName].subtitle;
  mobileMenu.value = pageName;
}

navButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    showPage(button.dataset.page);
  });
});

mobileMenu.addEventListener("change", function () {
  showPage(mobileMenu.value);
});

// ---------- 4. NEW in Step 11: show who is signed in ----------

// "Alex Smith" -> "AS"
function getInitials(name) {
  const words = name.split(" ");
  let initials = words[0].charAt(0);
  if (words.length > 1) {
    initials = initials + words[words.length - 1].charAt(0);
  }
  return initials.toUpperCase();
}

async function loadUser() {
  const user = await apiRequest("GET", "/api/me");
  if (user.error) {
    return;
  }
  document.getElementById("user-name").textContent = user.name;
  document.getElementById("user-email").textContent = user.email;
  document.getElementById("user-avatar").textContent = getInitials(user.name);

  // Also fill in the Settings form
  document.getElementById("settings-name").value = user.name;
  document.getElementById("settings-email").value = user.email;

  document.getElementById("settings-timezone").value =
  user.timezone || "Eastern Time (ET)";

  document.getElementById("settings-link").value =
  user.meetingLink || "";

  // NEW in Step 13: the link guests use to book with this user
  const bookingLink = "booking.html?host=" + encodeURIComponent(user.email);
  const shareLink = document.getElementById("share-link");
  shareLink.href = bookingLink;
  shareLink.textContent = window.location.origin + "/" + bookingLink;
}

// ---------- 5. NEW in Step 11: real sign out ----------
signOutButtons.forEach(function (button) {
  button.addEventListener("click", async function () {
    await apiRequest("POST", "/api/logout"); // the server forgets the token
    localStorage.removeItem("token");        // the browser forgets it too
    window.location.href = "index.html";
  });
});

// ---------- Availability ----------

const availabilityRows = document.querySelectorAll(
  "#availability-page .day-row"
);

const availabilityMessage = document.getElementById(
  "availability-message"
);

const saveAvailabilityButton = document.getElementById(
  "save-availability"
);

async function saveAvailability() {
  const availability = [];

  availabilityRows.forEach(function (row) {
    const times = row.querySelectorAll('input[type="time"]');

    availability.push({
      day: row.dataset.day,
      enabled: row.querySelector('input[type="checkbox"]').checked,
      start: times[0].value,
      end: times[1].value
    });
  });

  for (const day of availability) {
    if (day.enabled && (!day.start || !day.end || day.start >= day.end)) {
      availabilityMessage.textContent =
        "Please check the hours for " + day.day + ".";
      return;
    }
  }

  saveAvailabilityButton.disabled = true;
  availabilityMessage.textContent = "Saving...";

  try {
    const result = await apiRequest(
      "PUT",
      "/api/availability",
      { availability: availability }
    );

    if (result.success) {
      availabilityMessage.textContent = "Availability saved!";
    } else {
      availabilityMessage.textContent =
        result.error || "Unable to save availability.";
    }
  } catch (error) {
    availabilityMessage.textContent = "Unable to save availability.";
  } finally {
    saveAvailabilityButton.disabled = false;
  }
}

async function loadAvailability() {
  try {
    const result = await apiRequest("GET", "/api/availability");

    if (!Array.isArray(result.availability)) {
      availabilityMessage.textContent = "Unable to load availability.";
      return;
    }

    availabilityRows.forEach(function (row) {
      const day = result.availability.find(function (item) {
        return item.day === row.dataset.day;
      });

      if (day) {
        const times = row.querySelectorAll('input[type="time"]');

        row.querySelector('input[type="checkbox"]').checked =
          day.enabled;

        times[0].value = day.start;
        times[1].value = day.end;
      }
    });
  } catch (error) {
    availabilityMessage.textContent = "Unable to load availability.";
  }
}

saveAvailabilityButton.addEventListener("click", saveAvailability);

// ---------- Settings ----------

const saveSettingsButton = document.getElementById("save-settings");
const settingsMessage = document.getElementById("settings-message");

async function saveSettings() {
  const settings = {
    name: document.getElementById("settings-name").value.trim(),
    email: document.getElementById("settings-email").value.trim(),
    timezone: document.getElementById("settings-timezone").value,
    meetingLink: document.getElementById("settings-link").value.trim()
  };

  saveSettingsButton.disabled = true;
  settingsMessage.textContent = "Saving...";
  settingsMessage.style.color = "#64748b";

  try {
    const result = await apiRequest("PUT", "/api/settings", settings);

    if (result.success) {
      settingsMessage.textContent = "Settings saved successfully!";
      settingsMessage.style.color = "#166534";
      await loadUser();
    } else {
      settingsMessage.textContent =
        result.error || "Unable to save settings.";
      settingsMessage.style.color = "#dc2626";
    }
  } catch (error) {
    settingsMessage.textContent = "Unable to save settings.";
    settingsMessage.style.color = "#dc2626";
  } finally {
    saveSettingsButton.disabled = false;
  }
}

saveSettingsButton.addEventListener("click", saveSettings);

// ---------- 6. Start ----------
const savedPage = sessionStorage.getItem("currentPage");

showPage(
  Object.prototype.hasOwnProperty.call(pageInfo, savedPage)
    ? savedPage
    : "dashboard"
);

loadUser();
loadAvailability();
