
import {
    auth,
    provider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    updateProfile,
    onAuthStateChanged
} from "./firebase.js";

// DOM elements
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");

const formTitle = document.getElementById("form-title");
const formSubtitle = document.getElementById("form-subtitle");

const messageBox = document.getElementById("auth-message");

const googleButton = document.getElementById("google-login");
const forgotPasswordButton = document.getElementById("forgot-password");

// Display messages
function showMessage(message, type = "error") {
    messageBox.textContent = message;
    messageBox.className = `auth-message ${type}`;
}

function clearMessage() {
    messageBox.textContent = "";
    messageBox.className = "auth-message";
}

// Firebase error messages
function getErrorMessage(error) {
    const messages = {
        "auth/email-already-in-use":
            "An account already exists with this email address.",

        "auth/invalid-email":
            "Please enter a valid email address.",

        "auth/weak-password":
            "Password is too weak. Use at least 6 characters.",

        "auth/user-not-found":
            "No account found with this email address.",

        "auth/wrong-password":
            "Incorrect email or password.",

        "auth/invalid-credential":
            "Incorrect email or password.",

        "auth/too-many-requests":
            "Too many attempts. Please try again later.",

        "auth/popup-closed-by-user":
            "Google Sign-In was cancelled.",

        "auth/network-request-failed":
            "Network error. Please check your internet connection."
    };

    return messages[error.code] ||
        error.message ||
        "Something went wrong. Please try again.";
}

// Switch between Login and Registration
function showLoginForm() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    formTitle.textContent = "Welcome Back!";
    formSubtitle.textContent =
        "Sign in to continue your preparation.";

    clearMessage();
}

function showRegisterForm() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    formTitle.textContent = "Create Your Account";
    formSubtitle.textContent =
        "Join PlaceReady and start your preparation.";

    clearMessage();
}

loginTab.addEventListener("click", showLoginForm);
registerTab.addEventListener("click", showRegisterForm);

// Redirect authenticated users to dashboard
onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.replace("index.html");
    }
});

// Registration
registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();

    const name = document
        .getElementById("register-name")
        .value.trim();

    const email = document
        .getElementById("register-email")
        .value.trim();

    const password = document
        .getElementById("register-password")
        .value;

    const confirmPassword = document
        .getElementById("confirm-password")
        .value;

    const submitButton =
        document.getElementById("register-submit");

    if (name.length < 2) {
        showMessage("Please enter your full name.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.");
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Creating Account...";

    try {
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        await updateProfile(userCredential.user, {
            displayName: name
        });

        showMessage(
            "Account created successfully! Redirecting...",
            "success"
        );

        window.location.replace("index.html");

    } catch (error) {
        showMessage(getErrorMessage(error));

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Create Account";
    }
});

// Email and Password Login
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();

    const email = document
        .getElementById("login-email")
        .value.trim();

    const password = document
        .getElementById("login-password")
        .value;

    const submitButton =
        document.getElementById("login-submit");

    submitButton.disabled = true;
    submitButton.textContent = "Signing In...";

    try {
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        window.location.replace("index.html");

    } catch (error) {
        showMessage(getErrorMessage(error));

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Login to PlaceReady";
    }
});

// Google Sign-In
googleButton.addEventListener("click", async () => {
    clearMessage();

    googleButton.disabled = true;
    googleButton.textContent = "Connecting...";

    try {
        await signInWithPopup(auth, provider);

        window.location.replace("index.html");

    } catch (error) {
        showMessage(getErrorMessage(error));

    } finally {
        googleButton.disabled = false;
        googleButton.innerHTML =
            '<span class="google-icon">G</span> Continue with Google';
    }
});

// Forgot Password
forgotPasswordButton.addEventListener("click", async () => {
    clearMessage();

    const email = document
        .getElementById("login-email")
        .value.trim();

    if (!email) {
        showMessage(
            "Please enter your email address first."
        );
        document.getElementById("login-email").focus();
        return;
    }

    try {
        await sendPasswordResetEmail(auth, email);

        showMessage(
            "Password reset email sent. Please check your inbox.",
            "success"
        );

    } catch (error) {
        showMessage(getErrorMessage(error));
    }
});
