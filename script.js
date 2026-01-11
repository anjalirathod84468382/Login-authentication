function register() {
    const user = document.getElementById("regUsername").value.trim();
    const pass = document.getElementById("regPassword").value.trim();

    if (user === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registration successful!");
}

function login() {
    const user = document.getElementById("loginUsername").value.trim();
    const pass = document.getElementById("loginPassword").value.trim();

    const savedUser = localStorage.getItem("user");
    const savedPass = localStorage.getItem("pass");

    if (user === savedUser && pass === savedPass) {
        document.getElementById("securePage").style.display = "block";
        alert("Login successful!");
    } else {
        alert("Invalid login details");
    }
}

function logout() {
    document.getElementById("securePage").style.display = "none";
    alert("Logged out successfully");
}