
import { auth, signOut, onAuthStateChanged } from "./firebase.js";

const loginPage = "login.html";

// Update existing profile information
function updateUserDetails(user) {
    const name = user.displayName || user.email?.split("@")[0] || "Student";
    const initial = name.charAt(0).toUpperCase();

    const nameElement = document.getElementById("topStudentName");
    const avatarElement = document.getElementById("avatarInitial");
    const welcomeElement = document.getElementById("welcomeTitle");

    if (nameElement) {
        nameElement.textContent = name;
    }

    if (avatarElement) {
        if (user.photoURL) {
            const image = document.createElement("img");
            image.src = user.photoURL;
            image.alt = "Profile";
            image.style.width = "100%";
            image.style.height = "100%";
            image.style.objectFit = "cover";
            image.style.borderRadius = "50%";

            avatarElement.replaceChildren(image);
        } else {
            avatarElement.textContent = initial;
        }
    }

    if (welcomeElement) {
        welcomeElement.textContent = `Welcome back, ${name}! 👋`;
    }
}

// Add Logout option to the existing sidebar
function addLogoutButton() {
    const navigation = document.querySelector(".nav-links");

    if (!navigation || document.getElementById("placeReadyLogout")) {
        return;
    }

    const logoutButton = document.createElement("button");

    logoutButton.type = "button";
    logoutButton.id = "placeReadyLogout";
    logoutButton.className = "nav-link";

    logoutButton.innerHTML = `
        <span aria-hidden="true">↪</span>
        <span>Logout</span>
    `;

    logoutButton.style.width = "100%";
    logoutButton.style.border = "none";
    logoutButton.style.background = "transparent";
    logoutButton.style.textAlign = "left";
    logoutButton.style.cursor = "pointer";
    logoutButton.style.font = "inherit";

    logoutButton.addEventListener("click", async () => {
        logoutButton.disabled = true;

        try {
            await signOut(auth);
            window.location.replace(loginPage);
        } catch (error) {
            console.error("Logout failed:", error);
            alert("Unable to log out. Please try again.");
            logoutButton.disabled = false;
        }
    });

    navigation.appendChild(logoutButton);
}

// Monitor Firebase authentication state
onAuthStateChanged(auth, (user) => {
    if (!user) {
        return;
    }

    updateUserDetails(user);
    addLogoutButton();
});
