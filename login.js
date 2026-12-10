
// MERIT NOVA AI - LOGIN FUNCTIONALITY

// SHOW / HIDE PASSWORD
const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("change", function () {
    passwordInput.type = this.checked ? "text" : "password";
});

// REFRESHABLE CAPTCHA
const captchaCode = document.getElementById("captchaCode");
const captchaInput = document.getElementById("captchaInput");
const refreshCaptcha = document.getElementById("refreshCaptcha");

let currentCaptcha = "";

function generateCaptcha() {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    currentCaptcha = "";

    for (let i = 0; i < 6; i++) {
        currentCaptcha += characters[
            Math.floor(Math.random() * characters.length)
        ];
    }

    captchaCode.textContent = currentCaptcha;
    captchaInput.value = "";
}

generateCaptcha();

refreshCaptcha.addEventListener("click", generateCaptcha);

// EMAIL LOGIN
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;
    const enteredCaptcha = captchaInput.value.trim().toUpperCase();

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    if (enteredCaptcha !== currentCaptcha) {
        alert("Incorrect CAPTCHA. Please try again.");
        generateCaptcha();
        return;
    }

    alert("CAPTCHA verified! Real account authentication will be connected later.");

    generateCaptcha();
});

// GOOGLE LOGIN
document.getElementById("googleLogin").addEventListener("click", function () {
    alert("Google Sign-In will be connected after authentication setup.");
});

// APPLE LOGIN
document.getElementById("appleLogin").addEventListener("click", function () {
    alert("Apple Sign-In will be connected after authentication setup.");
});
