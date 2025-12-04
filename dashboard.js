// =============================
// LOAD USER INFO
// =============================
const currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
    window.location.href = "index.html"; // Redirect if not logged in
}

const user = JSON.parse(localStorage.getItem(currentUser));

// SHOW logged in user data
document.getElementById("profileUser").textContent = user.username;
document.getElementById("profileEmail").textContent = user.email;

// SHOW Last Login Time
document.getElementById("lastLogin").textContent = new Date().toLocaleString();


// =============================
// PAGE SWITCHING
// =============================
function showPage(page) {
    // Hide all pages
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");

    // Show selected page
    document.getElementById(page + "Page").style.display = "block";

    // Set page title
    document.getElementById("pageTitle").innerText =
        page.charAt(0).toUpperCase() + page.slice(1);

    // Add to activity logs
    addLog(page + " page opened");

    // Trigger achievements
    if (page === "profile") unlockAchievement("profile1");
    if (page === "activity") unlockAchievement("activity1");
    if (page === "achievements") unlockAchievement("achievement1");

    loadAchievements();
}


// =============================
// ACTIVITY LOG SYSTEM
// =============================
function addLog(text) {
    let logs = JSON.parse(localStorage.getItem("logs")) || [];
    logs.push(text + " — " + new Date().toLocaleTimeString());
    localStorage.setItem("logs", JSON.stringify(logs));
    loadLogs();
}

function loadLogs() {
    const logs = JSON.parse(localStorage.getItem("logs")) || [];
    const logsList = document.getElementById("logsList");
    logsList.innerHTML = "";

    logs.forEach(log => {
        let li = document.createElement("li");
        li.textContent = log;
        logsList.appendChild(li);
    });
}

loadLogs(); // Load logs on page load


// =============================
// LOGOUT
// =============================
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}


// =============================
// SCROLL TO TOP BUTTON SYSTEM
// (MERGED + CLEANED VERSION)
// =============================
window.onscroll = function () {
    let btn = document.getElementById("scrollTopBtn");

    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// Smooth scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
