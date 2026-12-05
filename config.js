// Firebase connection for the club stats tracker.
// From: Firebase console -> Project settings -> Your apps -> club-stats-web -> SDK setup and configuration -> Config.
// These values are NOT secret: they only tell the page which Firebase project to talk to.
// Who may read or write is decided by the security rules in firestore.rules, which run on Google's servers.
window.CLUB_FIREBASE = {
  apiKey: "AIzaSyDiO833p2PgRG3Acz27B54WV4xEXzZKS-s",
  authDomain: "club-stats.firebaseapp.com",
  projectId: "club-stats",
  storageBucket: "club-stats.firebasestorage.app",
  messagingSenderId: "87896095910",
  appId: "1:87896095910:web:c600df31aa92d806874867"
};
