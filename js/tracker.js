
import {
  auth,
  provider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  db,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where
} from "./firebase.js";

// HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDeadline = document.getElementById("taskDeadline");
const taskList = document.getElementById("taskList");

const googleSignIn = document.getElementById("googleSignIn");
const googleSignOut = document.getElementById("googleSignOut");
const loginMessage = document.getElementById("loginMessage");

let tasks = [];
let currentUser = null;

// Firestore collection
const tasksCollection = collection(db, "placementTasks");

// Google Sign-in
googleSignIn.addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    console.error(error);
    alert("Google Sign-in failed: " + error.message);
  }
});

// Google Sign-out
googleSignOut.addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error(error);
    alert("Sign-out failed: " + error.message);
  }
});

// Check authentication and load tasks
onAuthStateChanged(auth, async (user) => {

  currentUser = user;
  tasks = [];

  if (user) {

    loginMessage.textContent = "Signed in as " + user.email;

    googleSignIn.hidden = true;
    googleSignOut.hidden = false;
    taskForm.hidden = false;

    await loadTasks();

  } else {

    loginMessage.textContent =
      "Sign in to save your tasks online.";

    googleSignIn.hidden = false;
    googleSignOut.hidden = true;
    taskForm.hidden = true;

    showTasks();

  }

});

// READ: Load tasks from Firestore
async function loadTasks() {

  try {

    const q = query(
      tasksCollection,
      where("ownerUid", "==", currentUser.uid)
    );

    const snapshot = await getDocs(q);

    tasks = snapshot.docs.map(document => ({
      id: document.id,
      ...document.data()
    }));

    showTasks();

    tasks.forEach(scheduleReminder);

  } catch (error) {

    console.error("Loading tasks failed:", error);

    alert("Could not load tasks. Check Firestore settings.");

  }

}

// Request notification permission
async function requestNotificationPermission() {

  if (!("Notification" in window)) {
    alert("Notifications are not supported by this browser.");
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission === "default") {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }

  return false;
}

// Send reminder notification
async function sendReminder(task) {

  if (Notification.permission !== "granted") {
    return;
  }

  if (!("serviceWorker" in navigator)) {
    return;
  }

  try {

    const registration = await navigator.serviceWorker.ready;

    await registration.showNotification(
      "PlaceReady Reminder",
      {
        body: `Time to complete: ${task.name}`,
        icon: "./assets/icons/placeready-192.png",
        tag: `task-${task.id}`
      }
    );

    task.reminderSent = true;

    await updateDoc(
      doc(db, "placementTasks", task.id),
      { reminderSent: true }
    );

  } catch (error) {

    console.error("Notification error:", error);

  }

}

// Schedule a reminder
function scheduleReminder(task) {

  if (!task.deadline || task.done || task.reminderSent) {
    return;
  }

  const delay =
    new Date(task.deadline).getTime() - Date.now();

  if (delay <= 0) {
    return;
  }

  const maximumDelay = 2147480000;

  if (delay > maximumDelay) {

    setTimeout(() => {
      scheduleReminder(task);
    }, maximumDelay);

    return;
  }

  setTimeout(() => {

    const currentTask = tasks.find(
      item => item.id === task.id
    );

    if (
      currentTask &&
      !currentTask.done &&
      !currentTask.reminderSent
    ) {

      sendReminder(currentTask);

    }

  }, delay);

}

// Display tasks
function showTasks() {

  taskList.replaceChildren();

  tasks.forEach(task => {

    const item = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    const text = document.createElement("span");
    text.textContent = task.name;

    if (task.done) {
      text.style.textDecoration = "line-through";
    }

    if (task.deadline) {

      const deadlineText = document.createElement("small");

      deadlineText.textContent =
        " | Due: " + new Date(task.deadline).toLocaleString();

      text.appendChild(deadlineText);

    }

    // UPDATE: Change completion status
    checkbox.addEventListener("change", async () => {

      const newStatus = checkbox.checked;

      try {

        await updateDoc(
          doc(db, "placementTasks", task.id),
          { done: newStatus }
        );

        task.done = newStatus;
        showTasks();

      } catch (error) {

        console.error(error);
        alert("Could not update task.");

      }

    });

    // DELETE: Remove task
    const remove = document.createElement("button");

    remove.textContent = "Delete";
    remove.type = "button";

    remove.addEventListener("click", async () => {

      try {

        await deleteDoc(
          doc(db, "placementTasks", task.id)
        );

        tasks = tasks.filter(
          item => item.id !== task.id
        );

        showTasks();

      } catch (error) {

        console.error(error);
        alert("Could not delete task.");

      }

    });

    item.append(checkbox, text, remove);

    item.style.display = "flex";
    item.style.alignItems = "center";
    item.style.gap = "12px";
    item.style.margin = "12px 0";

    taskList.appendChild(item);

  });

  // Update progress
  const completed = tasks.filter(
    task => task.done
  ).length;

  const percent = tasks.length
    ? Math.round(completed / tasks.length * 100)
    : 0;

  document.getElementById("taskCount").textContent =
    `${completed} tasks completed out of ${tasks.length}`;

  document.getElementById("progressBar").value = percent;

  document.getElementById("progressText").textContent =
    `${percent}% completed`;

  document.getElementById("emptyMessage").hidden =
    tasks.length > 0;

}

// CREATE: Add task to Firestore
taskForm.addEventListener("submit", async event => {

  event.preventDefault();

  if (!currentUser) {
    alert("Please sign in first.");
    return;
  }

  const name = taskInput.value.trim();

  if (!name) {
    return;
  }

  const deadline = taskDeadline.value;

  if (
    deadline &&
    new Date(deadline).getTime() <= Date.now()
  ) {

    alert("Please select a future reminder date and time.");
    return;

  }

  if (deadline) {

    const permission = await requestNotificationPermission();

    if (!permission) {

      alert(
        "Please allow notifications to use reminders."
      );

      return;

    }

  }

  const task = {

    name: name,
    done: false,
    deadline: deadline || null,
    reminderSent: false,
    ownerUid: currentUser.uid

  };

  try {

    const result = await addDoc(tasksCollection, task);

    task.id = result.id;

    tasks.push(task);

    showTasks();
    scheduleReminder(task);

    taskInput.value = "";
    taskDeadline.value = "";
    taskInput.focus();

  } catch (error) {

    console.error("Adding task failed:", error);

    alert("Could not save task to Firestore.");

  }

});

// CLEAR ALL: Delete this user's tasks
document.getElementById("clearTasks")
  .addEventListener("click", async () => {

    if (tasks.length === 0) {
      return;
    }

    if (!confirm("Delete all preparation tasks?")) {
      return;
    }

    try {

      for (const task of tasks) {

        await deleteDoc(
          doc(db, "placementTasks", task.id)
        );

      }

      tasks = [];
      showTasks();

    } catch (error) {

      console.error(error);
      alert("Could not clear all tasks.");

    }

  });
