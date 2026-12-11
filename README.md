# PlaceReady – Student Placement Preparation Platform

PlaceReady is a student-focused placement preparation platform developed to make campus placement preparation easier, more organized, and accessible.

It is a responsive Progressive Web App (PWA) that provides students with tools to improve programming skills, practice aptitude and interviews, build resumes, explore company-specific preparation roadmaps, and track their preparation progress.

The application uses Firebase Authentication for secure student login and Cloud Firestore for online placement task storage.

## Key Features

### 1. Student Dashboard & Profile
- Student welcome section and dashboard.
- Display authenticated student's name.
- Manage student profile information.
- Quick access to placement preparation modules.
- Organized navigation across the application.
- Logout functionality.

### 2. User Authentication
- Student registration using email and password.
- Login using registered email and password.
- Google Sign-In authentication.
- Firebase Authentication session management.
- Protected application pages accessible only to authenticated users.
- Automatic redirection to the login page when users are not authenticated.
- Password reset through email.
- Support for both Google and email/password authentication.

### 3. Resume Builder
- Create and manage resume details.
- Preview resume content.
- Print or save the resume as a PDF.

### 4. Interview Practice
- Practice commonly asked HR and technical interview questions.
- Prepare for technical and HR interview rounds.

### 5. Aptitude Practice
- Practice aptitude questions and tests.
- Calculate scores and evaluate performance.

### 6. Placement Preparation Tracker
- Add personal preparation tasks.
- Set task deadlines.
- Mark tasks as completed.
- Track preparation progress.
- Receive deadline reminders.
- Save tasks to Cloud Firestore.
- Access saved tasks across devices using the same authenticated account.

### 7. Company Preparation
- Company-wise placement preparation roadmaps.
- Preparation guidance for:
  - TCS
  - Infosys
  - Wipro
  - Accenture

### 8. Placement Resources Library
- Collection of placement preparation resources.
- Search resources by keyword.
- Filter resources by category.

### 9. Daily Coding Practice
- Java, Python and C programming questions.
- Easy, Medium and Hard difficulty levels.
- Search and language filtering.
- Sample inputs and outputs.
- Hints and sample solutions.
- Coding progress tracking using LocalStorage.

**Note:** Daily Coding Practice currently supports question selection, hints, sample solutions and completion tracking. It does not execute or automatically evaluate submitted code.

### 10. Firebase Integration
- Firebase Authentication for student accounts.
- Email/Password registration and login.
- Google Sign-In.
- Authentication state management.
- Cloud Firestore integration for placement tasks.
- User-specific task ownership using Firebase UID (`ownerUid`).
- Firestore security rules to restrict task access to the authenticated owner.
- Cloud-saved tasks accessible across devices using the same account.

### 11. Progressive Web App (PWA)
- Installable application experience.
- Custom application icons.
- Service worker integration.
- Offline support for cached application resources.
- Responsive mobile-friendly interface.
- Application resource caching and cache version management.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| Vanilla JavaScript | Application functionality |
| LocalStorage | Browser-based progress storage |
| Firebase Authentication | Email/Password and Google Sign-In |
| Cloud Firestore | Online task storage |
| Firebase Security Rules | User-specific data access control |
| Service Worker | Offline functionality and caching |
| Web App Manifest | PWA installation |
| Web Push API | Notification functionality |
| Git & GitHub | Version control |
| Firebase Hosting | Application deployment |

## Project Structure

```text
PlaceReady/
│
├── index.html
├── login.html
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
│   ├── auth.js
│   ├── auth-ui.js
│   ├── route-guard.js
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
5. Open `index.html` using Live Server.
6. Configure the Firebase project with the required Authentication providers and Firestore database.
7. Add the local development domain to Firebase Authentication's authorized domains if required.

**Note:** Firebase Authentication and Cloud Firestore features require a valid Firebase configuration and internet connectivity. The Firebase web configuration can be included in the client application, but private service account credentials and other secrets must never be committed to GitHub.

## Authentication Workflow

PlaceReady uses Firebase Authentication to manage student accounts.

Supported authentication methods:

- **Email Registration:** Students can create accounts using their name, email address and password.
- **Email Login:** Registered students can log in using their email and password.
- **Google Sign-In:** Students can authenticate using their Google accounts.
- **Logout:** Students can securely sign out of their accounts.

Protected application pages check the authentication state and redirect unauthenticated visitors to the login page.

## Offline Support

PlaceReady uses a service worker to cache application resources for offline access.

Cached resources include:
- Main application pages.
- Login page.
- CSS stylesheets.
- JavaScript files.
- Placement preparation modules.
- Web app manifest.
- Application icons and screenshots.

The application uses browser Cache Storage and LocalStorage to support offline access and retain selected user progress.

**Note:** Offline caching does not guarantee that Firebase login, registration, password reset or Cloud Firestore operations will work without an internet connection.

## Deployment

PlaceReady is deployed using Firebase Hosting.

**Live Application:** https://placeready-632ff.web.app/

**GitHub Repository:** https://github.com/PramodGouda-28/PlaceReady

To deploy the latest changes to Firebase Hosting:

```bash
firebase deploy --only hosting
```

## Future Enhancements

- Enhanced student profile management.
- Additional company-specific preparation roadmaps.
- More programming practice questions.
- Improved preparation analytics and progress visualization.
- Additional placement preparation resources.

---

**Developed as a student placement preparation project.**
