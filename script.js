function showSignup() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
}

function showLogin() {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

// ============================
// SIGNUP FUNCTION
// ============================
document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("signupUser").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPass").value;

    // Check if username already exists
    if (localStorage.getItem(username)) {
        document.getElementById("signupMessage").innerHTML = "Username already taken!";
        return;
    }

    const userData = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem(username, JSON.stringify(userData));

    document.getElementById("signupMessage").innerHTML = "Account created successfully!";

    // WAIT 1 SECOND THEN SHOW LOGIN PAGE
    setTimeout(() => {
        showLogin();
        document.getElementById("signupMessage").innerHTML = "";
    }, 1000);
});


// ============================
// LOGIN FUNCTION
// ============================
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("loginUser").value;
    const password = document.getElementById("loginPass").value;

    const user = localStorage.getItem(username);

    // If user does not exist → return to login and show error
    if (!user) {
        document.getElementById("loginMessage").innerHTML = "User not found! Please sign up first.";
        return;
    }

    const data = JSON.parse(user);

    // Check password
    if (password === data.password) {
        document.getElementById("loginMessage").innerHTML = "Login successful!";

        // Save current user and redirect to dashboard
        localStorage.setItem("currentUser", username);

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 800);

    } else {
        document.getElementById("loginMessage").innerHTML = "Incorrect password!";
    }
});
