function showSignup() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
}

function showLogin() {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

// SIGNUP FUNCTION
document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("signupUser").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPass").value;

    const userData = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem(username, JSON.stringify(userData));

    document.getElementById("signupMessage").innerHTML = "Account created!";
});

// LOGIN FUNCTION
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("loginUser").value;
    const password = document.getElementById("loginPass").value;

    const user = localStorage.getItem(username);

    if (!user) {
        document.getElementById("loginMessage").innerHTML = "User not found!";
        return;
    }

    const data = JSON.parse(user);

    if (password === data.password) {
        document.getElementById("loginMessage").innerHTML = "Login successful!";
        // Redirect example:
        // window.location.href = "dashboard.html";
    } else {
        document.getElementById("loginMessage").innerHTML = "Incorrect password!";
    }
});
