const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const userError = document.getElementById("userError");
const passError = document.getElementById("passError");
const message = document.getElementById("message");
const toggle = document.getElementById("togglePassword");

if (toggle && password) {
    toggle.onclick = function () {
        const isPasswordVisible = password.type === "text";
        password.type = isPasswordVisible ? "password" : "text";
        toggle.innerHTML = isPasswordVisible
            ? '<i class="fa-solid fa-eye"></i>'
            : '<i class="fa-solid fa-eye-slash"></i>';
        toggle.setAttribute(
            "aria-label",
            isPasswordVisible ? "Show password" : "Hide password"
        );
    };
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    userError.textContent = "";
    passError.textContent = "";
    message.textContent = "";

    let valid = true;

    if (username.value.trim() === "") {
        userError.textContent = "Please enter your username or email.";
        valid = false;
    }

    if (password.value.trim() === "") {
        passError.textContent = "Please enter your password.";
        valid = false;
    } else if (password.value.length < 6) {
        passError.textContent = "Password must be at least 6 characters.";
        valid = false;
    }

    if (valid) {
        message.style.color = "#00ff7f";
        message.innerHTML = "✔ Login Successful!";

        setTimeout(function () {
            alert("Welcome " + username.value + "!");
        }, 700);
    }
});
