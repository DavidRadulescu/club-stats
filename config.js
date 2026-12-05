// Firebase connection for the club stats tracker.
// Get these values from: Firebase console -> Project settings -> Your apps -> (web app) -> SDK setup and configuration -> Config.
// They are NOT secret: they only tell the page which Firebase project to talk to.
// Who may read or write is decided by the security rules in firestore.rules, which run on Google's servers.
window.CLUB_FIREBASE = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
