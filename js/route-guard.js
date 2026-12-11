
import { auth, onAuthStateChanged } from "./firebase.js";

onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.replace("login.html");
        return;
    }

    // Firebase confirmed the authenticated session.
    document.documentElement.classList.remove("auth-pending");
});
