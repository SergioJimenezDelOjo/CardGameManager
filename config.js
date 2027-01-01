// Configuración pública de Firebase del proyecto que ya usas en tus otros
// repos (dam-calendario). Solo falta pegar la apiKey, la misma que tienes en
// la configuración de Firebase de esos repos.
//
// La configuración web de Firebase es un identificador, no un secreto:
// lo que protege los mazos son las reglas de Firestore
// (ver firebase/firestore.rules) y los dominios autorizados de Authentication.
window.CARD_GAME_MANAGER_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "dam-calendario.firebaseapp.com",
    projectId: "dam-calendario",
    storageBucket: "dam-calendario.firebasestorage.app",
    messagingSenderId: "600293382813",
    appId: "1:600293382813:web:c927c927445a9d03d09274"
  }
};
