// LOAD USER INFO
const currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
    window.location.href = "index.html"; // Not logged in
}

const user = JSON.parse(localStorage.getItem(currentUser));

// SHOW user data
document.getElementById("profileUser").textContent = user.username;
document.getElementById("profileEmail").textContent = user.email;

// SHOW Last Login
document.getElementById("lastLogin").textContent = new Date().toLocaleString();

// PAGE SWITCHING
function showPage(page) {
    document.getElementById("dashboardPage").style.display = "none";
    document.getElementById("profilePage").style.display = "none";
    document.getElementById("activityPage").style.display = "none";

    document.getElementById(page + "Page").style.display = "block";
    document.getElementById("pageTitle").innerText =
        page.charAt(0).toUpperCase() + page.slice(1);
    
    addLog(page + " page opened");
}

// ACTIVITY LOGS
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

    function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");

    document.getElementById(page + "Page").style.display = "block";
    document.getElementById("pageTitle").innerText =
        page.charAt(0).toUpperCase() + page.slice(1);

    addLog(page + " page opened");

    if (page === "profile") unlockAchievement("profile1");
    if (page === "activity") unlockAchievement("activity1");
    if (page === "achievements") unlockAchievement("achievement1");

    loadAchievements();
}

loadLogs();


function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}
