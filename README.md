# PlaceReady – Student Placement Preparation Platform

PlaceReady is a student-focused placement preparation platform developed to make campus placement preparation easier, more organized, and accessible.

It is a responsive Progressive Web App (PWA) that provides students with tools to improve programming skills, practice aptitude and interviews, build resumes, explore company-specific preparation roadmaps, and track their preparation progress.

## Key Features

### 1. Student Dashboard & Profile
- Student welcome section and dashboard.
- Manage student profile information.
- Quick access to placement preparation modules.
- Organized navigation across the application.

### 2. Resume Builder
- Create and manage resume details.
- Preview resume content.
- Print or save the resume as a PDF.

### 3. Interview Practice
- Practice commonly asked HR and technical interview questions.
- Prepare for technical and HR interview rounds.

### 4. Aptitude Practice
- Practice aptitude questions and tests.
- Calculate scores and evaluate performance.

### 5. Placement Preparation Tracker
- Add personal preparation tasks.
- Set task deadlines.
- Mark tasks as completed.
- Track preparation progress.
- Receive deadline reminders.

### 6. Company Preparation
- Company-wise placement preparation roadmaps.
- Preparation guidance for:
  - TCS
  - Infosys
  - Wipro
  - Accenture

### 7. Placement Resources Library
- Collection of placement preparation resources.
- Search resources by keyword.
- Filter resources by category.

### 8. Daily Coding Practice
- Java, Python and C programming questions.
- Easy, Medium and Hard difficulty levels.
- Search and language filtering.
- Sample inputs and outputs.
- Hints and sample solutions.
- Coding progress tracking using LocalStorage.

**Note:** Daily Coding Practice currently supports question selection, hints, sample solutions and completion tracking. It does not execute or automatically evaluate submitted code.

### 9. Firebase Integration
- Google Sign-In authentication.
- Cloud Firestore integration for placement tasks.
- User-specific task ownership.
- Cloud-saved tasks accessible across devices using the same Google account.

### 10. Progressive Web App (PWA)
- Installable application experience.
- Custom application icons.
- Service worker integration.
- Offline support for cached application resources.
- Responsive mobile-friendly interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| Vanilla JavaScript | Application functionality |
| LocalStorage | Browser-based progress storage |
| Firebase Authentication | Google Sign-In |
| Cloud Firestore | Online task storage |
| Service Worker | Offline functionality |
| Web App Manifest | PWA installation |
| Web Push API | Notification functionality |
| Git & GitHub | Version control |
| Firebase Hosting | Application deployment |

## Project Structure

```text
PlaceReady/
│
├── index.html
├── profile.html
├── resume.html
├── interview.html
├── aptitude.html
├── tracker.html
├── settings.html
├── company-preparation.html
├── placement-resources.html
├── daily-coding.html
├── 404.html
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── print.css
│
├── js/
│   ├── app.js
│   ├── firebase.js
│   ├── resume.js
│   ├── interview.js
│   ├── aptitude.js
│   ├── tracker.js
│   ├── company-preparation.js
│   ├── placement-resources.js
│   └── daily-coding.js
│
├── assets/
│   └── icons/
│
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
│
├── manifest.json
├── service-worker.js
├── firebase.json
└── README.md
```

## Running Locally

1. Clone the repository:

```bash
git clone https://github.com/PramodGouda-28/PlaceReady.git
```

2. Open the project folder:

```bash
cd PlaceReady
```

3. Open the folder in Visual Studio Code:

```bash
code .
```

4. Install the Live Server extension if it is not already installed.
5. Open `index.html`.
6. Right-click and select **Open with Live Server**.

Firebase Authentication and Firestore features require the Firebase project configuration and authorized domains to be correctly configured.

## Offline Support

PlaceReady uses a service worker to cache application resources for offline access.

Cached resources include:
- Main application pages.
- CSS stylesheets.
- JavaScript files.
- Placement preparation modules.
- Web app manifest.
- Application icons and screenshots.

The application uses browser Cache Storage and LocalStorage to support offline access and retain selected user progress.

