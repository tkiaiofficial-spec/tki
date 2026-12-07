const input = document.querySelector("#messageInput");
const sendButton = document.querySelector("#sendButton");
const messages = document.querySelector("#messages");
const welcomeMessage = document.querySelector("#welcomeMessage");

const menuButton = document.querySelector("#menuButton");
const sidebar = document.querySelector("#sidebar");
const newChatButton = document.querySelector("#newChatButton");
const conversationList = document.querySelector("#conversationList");
const favoriteConversationList = document.querySelector("#favoriteConversationList");
const sidebarSettingsButton = document.querySelector("#sidebarSettingsButton");
const settingsModal = document.querySelector("#settingsModal");
const closeSettingsModalButton = document.querySelector("#closeSettingsModal");
const settingsModalLanguage = document.querySelector("#settingsModalLanguage");
const settingsModalTextSize = document.querySelector("#settingsModalTextSize");
const settingsModalResetButton = document.querySelector("#settingsModalReset");

const profileButton = document.querySelector("#profileButton");
const profilePanel = document.querySelector("#profilePanel");

const appearanceButton = document.querySelector("#appearanceButton");
const appearanceMenu = document.querySelector("#appearanceMenu");

const lightTheme = document.querySelector("#lightTheme");
const darkTheme = document.querySelector("#darkTheme");

/* =========================
   SAUVEGARDE DU THÈME CLAIR / SOMBRE
========================= */
const TKI_APPEARANCE_KEY = "tki_appearance";

const savedAppearance =
  localStorage.getItem(TKI_APPEARANCE_KEY);

if (savedAppearance === "dark") {
  document.body.classList.add("dark-mode");
} else {
  document.body.classList.remove("dark-mode");
}

const languageButton = document.querySelector("#languageButton");
const languageMenu = document.querySelector("#languageMenu");

const notificationButton = document.querySelector("#notificationButton");
const notificationMenu = document.querySelector("#notificationMenu");

const settingsButton = document.querySelector("#settingsButton");
const settingsMenu = document.querySelector("#settingsMenu");

const textSize = document.querySelector("#textSize");
const resetSettings = document.querySelector("#resetSettings");

/* =========================
   PRÉFÉRENCES DE L'APPLICATION
========================= */
const TKI_APP_SETTINGS_KEY = "tki_app_settings_v1";
const DEFAULT_APP_SETTINGS = {
  language: "fr",
  general: true,
  responses: true,
  news: true,
  sound: true,
  animations: true,
  textSize: "normal"
};

const APP_TRANSLATIONS = {
  fr: {
    loginGoogle: "🔐 Se connecter avec Google", logoutGoogle: "🚪 Se déconnecter", welcomeHelper: "comment puis-je vous aider ?", guestUser: "Utilisateur", appearance: "🎨 Apparence", lightMode: "☀️ Clair", darkMode: "🌙 Sombre",
    customization: "🎨 Personnalisation", languageLabel: "🌍 Langue", notificationsLabel: "🔔 Notifications", settingsLabel: "⚙️ Paramètres",
    generalNotifications: "🔔 Notifications générales", responseNotifications: "🤖 Réponses terminées", newsNotifications: "🆕 Nouveautés TKI",
    soundLabel: "🔊 Sons", animationLabel: "✨ Animations", textSizeLabel: "🔤 Taille du texte", sizeSmall: "Petit", sizeNormal: "Normal", sizeLarge: "Grand",
    resetSettings: "🔄 Réinitialiser les paramètres", newDiscussion: "＋ Nouvelle discussion", favoritesTitle: "⭐ Favoris", discussionsTitle: "Discussions",
    fullSettingsTitle: "⚙️ Paramètres", settingsSubtitle: "Personnalise le fonctionnement de TKI.", generalSection: "Général", languageDescription: "Choisis la langue de l'interface.", interfaceLanguage: "Langue de l'interface",
    notificationDescription: "Choisis les notifications que TKI peut envoyer.", notificationHelp: "Les notifications du navigateur demandent son autorisation. Les annonces de nouveautés nécessitent une source d'actualités TKI.",
    displaySection: "Affichage", displayDescription: "Adapte l'apparence à tes préférences.", soundSection: "Sons", soundDescription: "Active ou coupe le signal à la fin d'une réponse.", settingsSavedLocally: "Tes préférences sont conservées sur cet appareil.",
    questionPlaceholder: "Posez votre question...", addImage: "Ajouter une image", webSearchDisabled: "Recherche Internet désactivée", sendLabel: "Envoyer", removeImage: "Retirer l'image", closeLabel: "Fermer",
    removeFavorite: "⭐ Retirer des favoris", addFavorite: "⭐ Ajouter aux favoris", renameConversation: "✏️ Renommer", deleteConversation: "🗑️ Effacer la conversation", renamePrompt: "Nouveau nom de la conversation :", untitledConversation: "Nouvelle conversation", sourcesUsed: "🌐 Sources utilisées"
  },
  en: {
    loginGoogle: "🔐 Sign in with Google", logoutGoogle: "🚪 Sign out", welcomeHelper: "how can I help you?", guestUser: "User", appearance: "🎨 Appearance", lightMode: "☀️ Light", darkMode: "🌙 Dark",
    customization: "🎨 Personalization", languageLabel: "🌍 Language", notificationsLabel: "🔔 Notifications", settingsLabel: "⚙️ Settings",
    generalNotifications: "🔔 General notifications", responseNotifications: "🤖 Responses completed", newsNotifications: "🆕 TKI news",
    soundLabel: "🔊 Sounds", animationLabel: "✨ Animations", textSizeLabel: "🔤 Text size", sizeSmall: "Small", sizeNormal: "Normal", sizeLarge: "Large",
    resetSettings: "🔄 Reset settings", newDiscussion: "＋ New chat", favoritesTitle: "⭐ Favorites", discussionsTitle: "Chats",
    fullSettingsTitle: "⚙️ Settings", settingsSubtitle: "Customize how TKI works.", generalSection: "General", languageDescription: "Choose the interface language.", interfaceLanguage: "Interface language",
    notificationDescription: "Choose which notifications TKI can send.", notificationHelp: "Browser notifications require permission. News alerts need a TKI news source to be connected.",
    displaySection: "Display", displayDescription: "Adjust the interface to your preferences.", soundSection: "Sound", soundDescription: "Play or mute the signal when a response finishes.", settingsSavedLocally: "Your preferences are saved on this device.",
    questionPlaceholder: "Ask your question...", addImage: "Add an image", webSearchDisabled: "Web search is disabled", sendLabel: "Send", removeImage: "Remove image", closeLabel: "Close",
    removeFavorite: "⭐ Remove from favorites", addFavorite: "⭐ Add to favorites", renameConversation: "✏️ Rename", deleteConversation: "🗑️ Delete conversation", renamePrompt: "New conversation name:", untitledConversation: "New conversation", sourcesUsed: "🌐 Sources used"
  },
  nl: {
    loginGoogle: "🔐 Inloggen met Google", logoutGoogle: "🚪 Uitloggen", welcomeHelper: "waarmee kan ik je helpen?", guestUser: "Gebruiker", appearance: "🎨 Uiterlijk", lightMode: "☀️ Licht", darkMode: "🌙 Donker",
    customization: "🎨 Personalisatie", languageLabel: "🌍 Taal", notificationsLabel: "🔔 Meldingen", settingsLabel: "⚙️ Instellingen",
    generalNotifications: "🔔 Algemene meldingen", responseNotifications: "🤖 Antwoorden voltooid", newsNotifications: "🆕 TKI-nieuws",
    soundLabel: "🔊 Geluiden", animationLabel: "✨ Animaties", textSizeLabel: "🔤 Tekstgrootte", sizeSmall: "Klein", sizeNormal: "Normaal", sizeLarge: "Groot",
    resetSettings: "🔄 Instellingen resetten", newDiscussion: "＋ Nieuw gesprek", favoritesTitle: "⭐ Favorieten", discussionsTitle: "Gesprekken",
    fullSettingsTitle: "⚙️ Instellingen", settingsSubtitle: "Pas de werking van TKI aan.", generalSection: "Algemeen", languageDescription: "Kies de taal van de interface.", interfaceLanguage: "Interfacetaal",
    notificationDescription: "Kies welke meldingen TKI mag sturen.", notificationHelp: "Browsermeldingen vereisen toestemming. Nieuwswaarschuwingen vereisen een gekoppelde TKI-nieuwsbron.",
    displaySection: "Weergave", displayDescription: "Pas de interface aan je voorkeuren aan.", soundSection: "Geluid", soundDescription: "Speel het signaal aan het einde van een antwoord af of demp het.", settingsSavedLocally: "Je voorkeuren worden op dit apparaat bewaard.",
    questionPlaceholder: "Stel je vraag...", addImage: "Afbeelding toevoegen", webSearchDisabled: "Zoeken op internet is uitgeschakeld", sendLabel: "Verzenden", removeImage: "Afbeelding verwijderen", closeLabel: "Sluiten",
    removeFavorite: "⭐ Uit favorieten verwijderen", addFavorite: "⭐ Aan favorieten toevoegen", renameConversation: "✏️ Naam wijzigen", deleteConversation: "🗑️ Gesprek verwijderen", renamePrompt: "Nieuwe naam voor het gesprek:", untitledConversation: "Nieuw gesprek", sourcesUsed: "🌐 Gebruikte bronnen"
  },
  es: {
    loginGoogle: "🔐 Iniciar sesión con Google", logoutGoogle: "🚪 Cerrar sesión", welcomeHelper: "¿cómo puedo ayudarte?", guestUser: "Usuario", appearance: "🎨 Apariencia", lightMode: "☀️ Claro", darkMode: "🌙 Oscuro",
    customization: "🎨 Personalización", languageLabel: "🌍 Idioma", notificationsLabel: "🔔 Notificaciones", settingsLabel: "⚙️ Ajustes",
    generalNotifications: "🔔 Notificaciones generales", responseNotifications: "🤖 Respuestas finalizadas", newsNotifications: "🆕 Novedades de TKI",
    soundLabel: "🔊 Sonidos", animationLabel: "✨ Animaciones", textSizeLabel: "🔤 Tamaño del texto", sizeSmall: "Pequeño", sizeNormal: "Normal", sizeLarge: "Grande",
    resetSettings: "🔄 Restablecer ajustes", newDiscussion: "＋ Nueva conversación", favoritesTitle: "⭐ Favoritos", discussionsTitle: "Conversaciones",
    fullSettingsTitle: "⚙️ Ajustes", settingsSubtitle: "Personaliza el funcionamiento de TKI.", generalSection: "General", languageDescription: "Elige el idioma de la interfaz.", interfaceLanguage: "Idioma de la interfaz",
    notificationDescription: "Elige qué notificaciones puede enviar TKI.", notificationHelp: "Las notificaciones del navegador requieren permiso. Los avisos de novedades necesitan una fuente de noticias de TKI conectada.",
    displaySection: "Pantalla", displayDescription: "Adapta la interfaz a tus preferencias.", soundSection: "Sonido", soundDescription: "Activa o silencia la señal al terminar una respuesta.", settingsSavedLocally: "Tus preferencias se guardan en este dispositivo.",
    questionPlaceholder: "Escribe tu pregunta...", addImage: "Añadir una imagen", webSearchDisabled: "Búsqueda web desactivada", sendLabel: "Enviar", removeImage: "Quitar imagen", closeLabel: "Cerrar",
    removeFavorite: "⭐ Quitar de favoritos", addFavorite: "⭐ Añadir a favoritos", renameConversation: "✏️ Renombrar", deleteConversation: "🗑️ Eliminar conversación", renamePrompt: "Nuevo nombre de la conversación:", untitledConversation: "Nueva conversación", sourcesUsed: "🌐 Fuentes utilizadas"
  },
  de: {
    loginGoogle: "🔐 Mit Google anmelden", logoutGoogle: "🚪 Abmelden", welcomeHelper: "wie kann ich dir helfen?", guestUser: "Benutzer", appearance: "🎨 Darstellung", lightMode: "☀️ Hell", darkMode: "🌙 Dunkel",
    customization: "🎨 Personalisierung", languageLabel: "🌍 Sprache", notificationsLabel: "🔔 Benachrichtigungen", settingsLabel: "⚙️ Einstellungen",
    generalNotifications: "🔔 Allgemeine Benachrichtigungen", responseNotifications: "🤖 Antworten abgeschlossen", newsNotifications: "🆕 TKI-Neuigkeiten",
    soundLabel: "🔊 Töne", animationLabel: "✨ Animationen", textSizeLabel: "🔤 Textgröße", sizeSmall: "Klein", sizeNormal: "Normal", sizeLarge: "Groß",
    resetSettings: "🔄 Einstellungen zurücksetzen", newDiscussion: "＋ Neuer Chat", favoritesTitle: "⭐ Favoriten", discussionsTitle: "Chats",
    fullSettingsTitle: "⚙️ Einstellungen", settingsSubtitle: "Passe die Funktionsweise von TKI an.", generalSection: "Allgemein", languageDescription: "Wähle die Sprache der Oberfläche.", interfaceLanguage: "Sprache der Oberfläche",
    notificationDescription: "Wähle, welche Benachrichtigungen TKI senden darf.", notificationHelp: "Browserbenachrichtigungen benötigen eine Berechtigung. Neuigkeiten benötigen eine verbundene TKI-Newsquelle.",
    displaySection: "Anzeige", displayDescription: "Passe die Oberfläche an deine Wünsche an.", soundSection: "Ton", soundDescription: "Aktiviere oder deaktiviere den Ton am Ende einer Antwort.", settingsSavedLocally: "Deine Einstellungen werden auf diesem Gerät gespeichert.",
    questionPlaceholder: "Stelle deine Frage...", addImage: "Bild hinzufügen", webSearchDisabled: "Websuche deaktiviert", sendLabel: "Senden", removeImage: "Bild entfernen", closeLabel: "Schließen",
    removeFavorite: "⭐ Aus Favoriten entfernen", addFavorite: "⭐ Zu Favoriten hinzufügen", renameConversation: "✏️ Umbenennen", deleteConversation: "🗑️ Unterhaltung löschen", renamePrompt: "Neuer Name der Unterhaltung:", untitledConversation: "Neue Unterhaltung", sourcesUsed: "🌐 Verwendete Quellen"
  }
};

const MORE_TRANSLATIONS = {
  fr: {
    myAccount:"Mon compte", customizationModalTitle:"🎨 Personnalisation", customizationIntro:"Personnalise l'apparence de TKI.", themeSection:"🌟 Thèmes TKI", themeDescription:"Choisis une ambiance prédéfinie pour TKI.", classicTheme:"TKI classique", halloweenTheme:"Halloween", christmasTheme:"Noël", newyearTheme:"Nouvel An", aidTheme:"Aïd", wallpaperLabel:"Fond d'écran", bubbleSection:"💬 Couleur des bulles", bubbleDescription:"Choisis une couleur prédéfinie pour tes messages.", goldColor:"Or", blueColor:"Bleu", greenColor:"Vert", purpleColor:"Violet", redColor:"Rouge", advancedPersonalization:"⭐ Personnalisation avancée", proDescription:"Débloque davantage de possibilités avec TKI Pro.", customWallpaperTitle:"🖼️ Fond d'écran personnalisé", customWallpaperDescription:"Utilise ta propre image comme arrière-plan de TKI.", chooseImage:"🖼️ Choisir une image", removeButton:"Retirer", customColorsTitle:"🎨 Couleurs personnalisées", customColorsDescription:"Choisis librement les couleurs de tes bulles.", myBubbleLabel:"Moi", aiBubbleLabel:"TKI", accentColorTitle:"✨ Couleur principale de TKI", accentColorDescription:"Personnalise la couleur principale de l'interface.", colorLabel:"Couleur", imageIconTitle:"🖼️ Icône Image", imageIconDescription:"Choisis l'icône utilisée pour envoyer une image.", optionImage:"🖼️ Image", optionCamera:"📷 Appareil photo", optionLandscape:"🌄 Paysage", optionCreative:"🎨 Créatif", webIconTitle:"🌐 Icône Internet", webIconDescription:"Choisis l'icône utilisée pour la recherche Internet.", optionInternet:"🌐 Internet", optionSearch:"🔎 Recherche", optionWeb:"🕸️ Web", optionComputer:"💻 Ordinateur", resetCustomization:"🔄 Réinitialiser", doneLabel:"Terminé", welcomeGreeting:"Bonjour,", deleteConfirm:"Supprimer cette conversation ?", deleteError:"Impossible de supprimer la conversation."
  },
  en: {
    myAccount:"My account", customizationModalTitle:"🎨 Personalization", customizationIntro:"Personalize TKI's appearance.", themeSection:"🌟 TKI themes", themeDescription:"Choose a predefined look for TKI.", classicTheme:"Classic TKI", halloweenTheme:"Halloween", christmasTheme:"Christmas", newyearTheme:"New Year", aidTheme:"Eid", wallpaperLabel:"Wallpaper", bubbleSection:"💬 Bubble colors", bubbleDescription:"Choose a preset color for your messages.", goldColor:"Gold", blueColor:"Blue", greenColor:"Green", purpleColor:"Purple", redColor:"Red", advancedPersonalization:"⭐ Advanced personalization", proDescription:"Unlock more possibilities with TKI Pro.", customWallpaperTitle:"🖼️ Custom wallpaper", customWallpaperDescription:"Use your own image as TKI's background.", chooseImage:"🖼️ Choose an image", removeButton:"Remove", customColorsTitle:"🎨 Custom colors", customColorsDescription:"Choose the colors of your message bubbles.", myBubbleLabel:"Me", aiBubbleLabel:"TKI", accentColorTitle:"✨ TKI accent color", accentColorDescription:"Customize the interface's main color.", colorLabel:"Color", imageIconTitle:"🖼️ Image icon", imageIconDescription:"Choose the icon used to send an image.", optionImage:"🖼️ Image", optionCamera:"📷 Camera", optionLandscape:"🌄 Landscape", optionCreative:"🎨 Creative", webIconTitle:"🌐 Web icon", webIconDescription:"Choose the icon used for web search.", optionInternet:"🌐 Internet", optionSearch:"🔎 Search", optionWeb:"🕸️ Web", optionComputer:"💻 Computer", resetCustomization:"🔄 Reset", doneLabel:"Done", welcomeGreeting:"Hello,", deleteConfirm:"Delete this conversation?", deleteError:"Unable to delete the conversation."
  },
  nl: {
    myAccount:"Mijn account", customizationModalTitle:"🎨 Personalisatie", customizationIntro:"Pas het uiterlijk van TKI aan.", themeSection:"🌟 TKI-thema's", themeDescription:"Kies een vooraf ingestelde stijl voor TKI.", classicTheme:"Klassieke TKI", halloweenTheme:"Halloween", christmasTheme:"Kerstmis", newyearTheme:"Nieuwjaar", aidTheme:"Eid", wallpaperLabel:"Achtergrond", bubbleSection:"💬 Tekstballonkleuren", bubbleDescription:"Kies een vooraf ingestelde kleur voor je berichten.", goldColor:"Goud", blueColor:"Blauw", greenColor:"Groen", purpleColor:"Paars", redColor:"Rood", advancedPersonalization:"⭐ Geavanceerde personalisatie", proDescription:"Ontgrendel meer mogelijkheden met TKI Pro.", customWallpaperTitle:"🖼️ Eigen achtergrond", customWallpaperDescription:"Gebruik je eigen afbeelding als achtergrond voor TKI.", chooseImage:"🖼️ Afbeelding kiezen", removeButton:"Verwijderen", customColorsTitle:"🎨 Eigen kleuren", customColorsDescription:"Kies zelf de kleuren van je berichten.", myBubbleLabel:"Ik", aiBubbleLabel:"TKI", accentColorTitle:"✨ Hoofdkleur van TKI", accentColorDescription:"Pas de hoofdkleur van de interface aan.", colorLabel:"Kleur", imageIconTitle:"🖼️ Afbeeldingspictogram", imageIconDescription:"Kies het pictogram om een afbeelding te versturen.", optionImage:"🖼️ Afbeelding", optionCamera:"📷 Camera", optionLandscape:"🌄 Landschap", optionCreative:"🎨 Creatief", webIconTitle:"🌐 Internetpictogram", webIconDescription:"Kies het pictogram voor internetzoeken.", optionInternet:"🌐 Internet", optionSearch:"🔎 Zoeken", optionWeb:"🕸️ Web", optionComputer:"💻 Computer", resetCustomization:"🔄 Resetten", doneLabel:"Klaar", welcomeGreeting:"Hallo,", deleteConfirm:"Dit gesprek verwijderen?", deleteError:"Het gesprek kan niet worden verwijderd."
  },
  es: {
    myAccount:"Mi cuenta", customizationModalTitle:"🎨 Personalización", customizationIntro:"Personaliza el aspecto de TKI.", themeSection:"🌟 Temas de TKI", themeDescription:"Elige un estilo predeterminado para TKI.", classicTheme:"TKI clásico", halloweenTheme:"Halloween", christmasTheme:"Navidad", newyearTheme:"Año Nuevo", aidTheme:"Eid", wallpaperLabel:"Fondo de pantalla", bubbleSection:"💬 Color de los mensajes", bubbleDescription:"Elige un color predeterminado para tus mensajes.", goldColor:"Dorado", blueColor:"Azul", greenColor:"Verde", purpleColor:"Morado", redColor:"Rojo", advancedPersonalization:"⭐ Personalización avanzada", proDescription:"Desbloquea más posibilidades con TKI Pro.", customWallpaperTitle:"🖼️ Fondo personalizado", customWallpaperDescription:"Usa tu propia imagen como fondo de TKI.", chooseImage:"🖼️ Elegir imagen", removeButton:"Quitar", customColorsTitle:"🎨 Colores personalizados", customColorsDescription:"Elige los colores de tus mensajes.", myBubbleLabel:"Yo", aiBubbleLabel:"TKI", accentColorTitle:"✨ Color principal de TKI", accentColorDescription:"Personaliza el color principal de la interfaz.", colorLabel:"Color", imageIconTitle:"🖼️ Icono de imagen", imageIconDescription:"Elige el icono para enviar una imagen.", optionImage:"🖼️ Imagen", optionCamera:"📷 Cámara", optionLandscape:"🌄 Paisaje", optionCreative:"🎨 Creativo", webIconTitle:"🌐 Icono de Internet", webIconDescription:"Elige el icono para la búsqueda web.", optionInternet:"🌐 Internet", optionSearch:"🔎 Buscar", optionWeb:"🕸️ Web", optionComputer:"💻 Ordenador", resetCustomization:"🔄 Restablecer", doneLabel:"Listo", welcomeGreeting:"Hola,", deleteConfirm:"¿Eliminar esta conversación?", deleteError:"No se ha podido eliminar la conversación."
  },
  de: {
    myAccount:"Mein Konto", customizationModalTitle:"🎨 Personalisierung", customizationIntro:"Passe das Erscheinungsbild von TKI an.", themeSection:"🌟 TKI-Themen", themeDescription:"Wähle ein voreingestelltes TKI-Design.", classicTheme:"Klassisches TKI", halloweenTheme:"Halloween", christmasTheme:"Weihnachten", newyearTheme:"Neujahr", aidTheme:"Eid", wallpaperLabel:"Hintergrundbild", bubbleSection:"💬 Nachrichtenfarben", bubbleDescription:"Wähle eine voreingestellte Farbe für deine Nachrichten.", goldColor:"Gold", blueColor:"Blau", greenColor:"Grün", purpleColor:"Lila", redColor:"Rot", advancedPersonalization:"⭐ Erweiterte Personalisierung", proDescription:"Schalte weitere Möglichkeiten mit TKI Pro frei.", customWallpaperTitle:"🖼️ Eigenes Hintergrundbild", customWallpaperDescription:"Verwende dein eigenes Bild als TKI-Hintergrund.", chooseImage:"🖼️ Bild auswählen", removeButton:"Entfernen", customColorsTitle:"🎨 Eigene Farben", customColorsDescription:"Wähle die Farben deiner Nachrichtenblasen.", myBubbleLabel:"Ich", aiBubbleLabel:"TKI", accentColorTitle:"✨ TKI-Hauptfarbe", accentColorDescription:"Passe die Hauptfarbe der Oberfläche an.", colorLabel:"Farbe", imageIconTitle:"🖼️ Bildsymbol", imageIconDescription:"Wähle das Symbol zum Senden eines Bildes.", optionImage:"🖼️ Bild", optionCamera:"📷 Kamera", optionLandscape:"🌄 Landschaft", optionCreative:"🎨 Kreativ", webIconTitle:"🌐 Internetsymbol", webIconDescription:"Wähle das Symbol für die Websuche.", optionInternet:"🌐 Internet", optionSearch:"🔎 Suche", optionWeb:"🕸️ Web", optionComputer:"💻 Computer", resetCustomization:"🔄 Zurücksetzen", doneLabel:"Fertig", welcomeGreeting:"Hallo,", deleteConfirm:"Diese Unterhaltung löschen?", deleteError:"Die Unterhaltung konnte nicht gelöscht werden."
  }
};

function loadAppSettings() {
  try {
    const saved = localStorage.getItem(TKI_APP_SETTINGS_KEY);
    const parsed = saved ? JSON.parse(saved) : {};
    return {
      ...DEFAULT_APP_SETTINGS,
      ...(parsed && typeof parsed === "object" ? parsed : {}),
      language: ["fr", "en", "nl", "es", "de"].includes(parsed.language) ? parsed.language : "fr",
      textSize: ["small", "normal", "large"].includes(parsed.textSize) ? parsed.textSize : "normal"
    };
  } catch (error) {
    console.warn("Impossible de charger les préférences TKI :", error);
    return { ...DEFAULT_APP_SETTINGS };
  }
}

let appSettings = loadAppSettings();

function saveAppSettings() {
  try {
    localStorage.setItem(TKI_APP_SETTINGS_KEY, JSON.stringify(appSettings));
  } catch (error) {
    console.warn("Impossible d'enregistrer les préférences TKI :", error);
  }
}

function translate(key) {
  const language = appSettings.language || "fr";
  return (MORE_TRANSLATIONS[language] && MORE_TRANSLATIONS[language][key]) ||
    (APP_TRANSLATIONS[language] && APP_TRANSLATIONS[language][key]) ||
    (MORE_TRANSLATIONS.fr && MORE_TRANSLATIONS.fr[key]) ||
    APP_TRANSLATIONS.fr[key] || key;
}

function applyLanguage() {
  const language = appSettings.language || "fr";
  const translations = {
    ...APP_TRANSLATIONS.fr,
    ...(APP_TRANSLATIONS[language] || {}),
    ...(MORE_TRANSLATIONS.fr || {}),
    ...(MORE_TRANSLATIONS[language] || {})
  };
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(function(element) {
    const key = element.dataset.i18n;
    const value = translations[key];
    if (!value) return;
    if (key === "loginGoogle") {
      const loggedIn = typeof auth !== "undefined" && !!auth.currentUser;
      element.textContent = loggedIn ? (translations.logoutGoogle || "🚪 Sign out") : value;
    } else if (key === "myAccount" && typeof auth !== "undefined" && auth.currentUser) {
      /* Ne pas remplacer l'adresse e-mail du compte par le libellé « Mon compte ». */
      return;
    } else if (key === "welcomeGreeting") {
      const userName = element.querySelector("#username");
      let displayedName = userName ? userName.textContent : "";
      if (!(typeof auth !== "undefined" && auth.currentUser)) {
        displayedName = translations.welcomeHelper || displayedName;
      }
      element.textContent = value + " ";
      const rebuiltName = document.createElement("span");
      rebuiltName.id = "username";
      rebuiltName.textContent = displayedName;
      element.appendChild(rebuiltName);
      element.appendChild(document.createTextNode(" ✨"));
    } else {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function(element) {
    const key = element.dataset.i18nPlaceholder;
    const value = translations[key] || APP_TRANSLATIONS.fr[key];
    if (value) element.setAttribute("placeholder", value);
  });

  document.querySelectorAll("[data-i18n-title]").forEach(function(element) {
    const key = element.dataset.i18nTitle;
    const value = translations[key] || APP_TRANSLATIONS.fr[key];
    if (value) element.setAttribute("title", value);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach(function(element) {
    const key = element.dataset.i18nAriaLabel;
    const value = translations[key] || APP_TRANSLATIONS.fr[key];
    if (value) element.setAttribute("aria-label", value);
  });

  document.querySelectorAll(".language-option").forEach(function(option) {
    option.classList.toggle("selected", option.dataset.language === language);
    option.setAttribute("aria-pressed", String(option.dataset.language === language));
  });

  if (settingsModalLanguage) settingsModalLanguage.value = language;
}

function syncAppSettingsControls() {
  document.querySelectorAll(".toggle[data-setting]").forEach(function(toggle) {
    const key = toggle.dataset.setting;
    const enabled = appSettings[key] === true;
    toggle.classList.toggle("active", enabled);
    toggle.textContent = enabled ? "ON" : "OFF";
    toggle.setAttribute("aria-pressed", String(enabled));
  });

  if (textSize) textSize.value = appSettings.textSize;
  if (settingsModalTextSize) settingsModalTextSize.value = appSettings.textSize;
}

function applyAppSettings() {
  document.body.classList.remove("text-small", "text-normal", "text-large");
  document.body.classList.add("text-" + appSettings.textSize);
  document.body.classList.toggle("no-animations", appSettings.animations !== true);
  syncAppSettingsControls();
  applyLanguage();
}

async function askForNotificationPermission() {
  if (!("Notification" in window)) {
    alert(appSettings.language === "fr"
      ? "Ce navigateur ne prend pas en charge les notifications."
      : appSettings.language === "nl"
        ? "Deze browser ondersteunt geen meldingen."
        : appSettings.language === "es"
          ? "Este navegador no admite notificaciones."
          : appSettings.language === "de"
            ? "Dieser Browser unterstützt keine Benachrichtigungen."
            : "This browser does not support notifications.");
    return false;
  }

  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") {
    alert(appSettings.language === "fr"
      ? "Les notifications sont bloquées dans les paramètres du navigateur."
      : appSettings.language === "nl"
        ? "Meldingen zijn geblokkeerd in de browserinstellingen."
        : appSettings.language === "es"
          ? "Las notificaciones están bloqueadas en el navegador."
          : appSettings.language === "de"
            ? "Benachrichtigungen sind in den Browsereinstellungen blockiert."
            : "Notifications are blocked in your browser settings.");
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  } catch (error) {
    console.warn("Demande d'autorisation des notifications impossible :", error);
    return false;
  }
}

function playResponseCompletionSound() {
  if (appSettings.sound !== true) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, context.currentTime);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.22);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.23);
    oscillator.addEventListener("ended", function() { context.close(); }, { once: true });
  } catch (error) {
    console.debug("Le son de fin de réponse n'a pas pu être joué :", error);
  }
}

function handleResponseCompleted(responseText) {
  playResponseCompletionSound();
  if (
    !document.hidden ||
    appSettings.general !== true ||
    appSettings.responses !== true ||
    !("Notification" in window) ||
    Notification.permission !== "granted"
  ) return;

  try {
    new Notification("TKI", {
      body: String(responseText || "").slice(0, 150) || "TKI a terminé une réponse.",
      tag: "tki-response-complete"
    });
  } catch (error) {
    console.debug("La notification TKI n'a pas pu être affichée :", error);
  }
}

function openSettingsModal() {
  if (!settingsModal) return;
  if (sidebar) sidebar.classList.remove("open");
  if (profilePanel) profilePanel.classList.remove("open");
  if (appearanceMenu) appearanceMenu.classList.remove("open");
  if (languageMenu) languageMenu.classList.remove("open");
  if (notificationMenu) notificationMenu.classList.remove("open");
  if (settingsMenu) settingsMenu.classList.remove("open");
  syncAppSettingsControls();
  settingsModal.classList.add("open");
  settingsModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("settings-modal-open");
  if (closeSettingsModalButton) closeSettingsModalButton.focus();
}

function closeSettingsModal() {
  if (!settingsModal) return;
  settingsModal.classList.remove("open");
  settingsModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("settings-modal-open");
}

function resetAppSettings() {
  appSettings = { ...DEFAULT_APP_SETTINGS };
  saveAppSettings();
  document.body.classList.remove("dark-mode");
  localStorage.setItem(TKI_APPEARANCE_KEY, "light");
  applyAppSettings();
}



/* =========================
   AJOUT IMAGE
========================= */

const imageButton =
  document.querySelector("#imageButton");

const imageInput =
  document.querySelector("#imageInput");

const imagePreviewContainer =
  document.querySelector("#imagePreviewContainer");

const imagePreview =
  document.querySelector("#imagePreview");

const removeImageButton =
  document.querySelector("#removeImageButton");

let selectedImage = null;


imageButton.addEventListener(
  "click",
  function() {
    imageInput.click();
  }
);


imageInput.addEventListener(
  "change",
  function() {

    const file =
      imageInput.files[0];

    if (!file) {
      return;
    }

    const maxImageSize =
      6 * 1024 * 1024;

    if (
      file.size >
      maxImageSize
    ) {

      alert(
        "L'image est trop grande. La taille maximale est de 6 Mo."
      );

      imageInput.value = "";

      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/heic",
      "image/heif"
    ];

    if (
      !allowedTypes.includes(
        file.type
      )
    ) {

      alert(
        "Ce format d'image n'est pas pris en charge."
      );

      imageInput.value = "";

      return;
    }

    const reader =
      new FileReader();

    reader.onload =
      function(event) {

        selectedImage = {

          mimeType:
            file.type,

          data:
            event.target.result
              .split(",")[1],

          preview:
            event.target.result

        };

        imagePreview.src =
          selectedImage.preview;

        imagePreviewContainer.classList.add(
          "show"
        );

      };

    reader.onerror =
      function() {

        alert(
          "Impossible de lire cette image."
        );

      };

    reader.readAsDataURL(
      file
    );

  }
);


removeImageButton.addEventListener(
  "click",
  function() {

    selectedImage = null;

    imageInput.value = "";

    imagePreview.src = "";

    imagePreviewContainer.classList.remove(
      "show"
    );

  }
);


/* =========================
   RECHERCHE INTERNET
========================= */

const webSearchButton =
  document.querySelector(
    "#webSearchButton"
  );

let webSearchEnabled =
  false;


webSearchButton.addEventListener(
  "click",
  function(event) {

    event.stopPropagation();

    webSearchEnabled =
      !webSearchEnabled;

    webSearchButton.classList.toggle(
      "active",
      webSearchEnabled
    );

    if (
      webSearchEnabled
    ) {

      webSearchButton.title =
        "Recherche Internet activée";

    } else {

      webSearchButton.title =
        "Recherche Internet désactivée";

    }

  }
);


/* =========================
   FIREBASE AUTH
   FIREBASE = CONNEXION GOOGLE
========================= */

const googleLoginButton =
  document.querySelector("#googleLoginButton");

const profileName =
  document.querySelector("#profileName");

const profileEmail =
  document.querySelector("#profileEmail");

const profileAvatar =
  document.querySelector("#profileAvatar");


const firebaseConfig = {

  apiKey:
    "AIzaSyB9s5-gvfGtDUhUiQTGnBI_HG29NM_S1Ko",

  authDomain:
    "tki-protection-2.firebaseapp.com",

  projectId:
    "tki-protection-2",

  storageBucket:
    "tki-protection-2.firebasestorage.app",

  messagingSenderId:
    "105777475845",

  appId:
    "1:105777475845:web:6fe709f19655a2ab4ac76c"

};


firebase.initializeApp(
  firebaseConfig
);


const auth =
  firebase.auth();


const googleProvider =
  new firebase.auth.GoogleAuthProvider();


/* =========================
   RENDER / SUPABASE API
========================= */

const API_BASE_URL =
  "https://tki-backend.onrender.com";


function getApiHeaders(
  extraHeaders = {}
) {

  const headers = {

    "Content-Type":
      "application/json",

    ...extraHeaders

  };


  if (
    auth.currentUser
  ) {

    headers["x-user-id"] =
      auth.currentUser.uid;

  }


  return headers;

}


async function apiFetch(
  endpoint,
  options = {}
) {

  if (
    !auth.currentUser
  ) {

    throw new Error(
      "Utilisateur non connecté."
    );

  }


  const response =
    await fetch(

      API_BASE_URL +
      endpoint,

      {

        ...options,

        headers:
          getApiHeaders(
            options.headers ||
            {}
          )

      }

    );


  let data = {};


  try {

    data =
      await response.json();

  } catch (error) {

    data = {};

  }


  if (
    !response.ok
  ) {

    const apiError =
      new Error(

        data.error ||
        data.message ||
        `Erreur API (${response.status})`

      );


    apiError.status =
      response.status;


    apiError.code =
      data.code ||
      null;


    apiError.used =
      data.used ??
      null;


    apiError.limit =
      data.limit ??
      null;


    throw apiError;

  }


  return data;

}


/* =========================
   TKI FREE
========================= */

const TKI_FREE_DEFAULT_LIMIT =
  30;


let tkiFreeUsed =
  0;


let tkiFreeLimit =
  TKI_FREE_DEFAULT_LIMIT;


let tkiPlan =
  "free";

let tkiPlanIndicator =
  null;



/* =========================
   PERSONNALISATION TKI
========================= */

const customizationButton =
  document.querySelector("#customizationButton");

const customizationModal =
  document.querySelector("#customizationModal");

const closeCustomizationButton =
  document.querySelector("#closeCustomizationButton");

const customizationDoneButton =
  document.querySelector("#closeCustomizationButtonBottom");

const resetCustomizationButton =
  document.querySelector("#resetCustomizationButton");

const wallpaperButton =
  document.querySelector("#wallpaperButton");

const wallpaperInput =
  document.querySelector("#wallpaperInput");

const removeWallpaperButton =
  document.querySelector("#removeWallpaperButton");

const userBubbleColor =
  document.querySelector("#userBubbleColor");

const aiBubbleColor =
  document.querySelector("#aiBubbleColor");

const accentColor =
  document.querySelector("#accentColor");

const imageIconSelect =
  document.querySelector("#imageIconSelect");

const webIconSelect =
  document.querySelector("#webIconSelect");


const TKI_PERSONALIZATION_KEY =
  "tki_personalization";


const DEFAULT_PERSONALIZATION = {
  theme: "default",
  themeBackgrounds: {
    default: false,
    halloween: false,
    christmas: false,
    newyear: false,
    aid: false
  },
  userBubbleColor: "",
  aiBubbleColor: "",
  accentColor: "",
  wallpaper: "",
  wallpaperBlur: 0,
  imageIcon: "🖼️",
  webIcon: "🌐"
};


const TKI_BUBBLE_COLORS = {
  gold: "#C9A227",
  blue: "#4A90E2",
  green: "#43A047",
  purple: "#8E5BD9",
  red: "#E05252"
};


let tkiPersonalization = {
  ...DEFAULT_PERSONALIZATION
};


function isTKIPro() {
  return tkiPlan === "pro";
}


function isValidColor(value) {
  if (!value || typeof value !== "string") {
    return false;
  }

  const test = document.createElement("div");
  test.style.color = value;

  return test.style.color !== "";
}


function loadTKIPersonalization() {
  try {
    const saved =
      localStorage.getItem(TKI_PERSONALIZATION_KEY);

    if (!saved) {
      tkiPersonalization = {
        ...DEFAULT_PERSONALIZATION
      };
      return;
    }

    const parsed = JSON.parse(saved);

    tkiPersonalization = {
      ...DEFAULT_PERSONALIZATION,
      ...(parsed || {})
    };

    /*
      MIGRATION :

      L'ancien thème "Pâques" est remplacé
      définitivement par "Nouvelle année".

      Si un ancien réglage "easter" existe
      encore dans le navigateur, il devient
      automatiquement "newyear".
    */

    if (
      tkiPersonalization.theme === "easter"
    ) {
      tkiPersonalization.theme =
        "newyear";
    }

    if (
      ![
        "default",
        "halloween",
        "christmas",
        "newyear",
        "aid"
      ].includes(
        tkiPersonalization.theme
      )
    ) {
      tkiPersonalization.theme = "default";
    }

    /*
      FONDS D'ÉCRAN DES THÈMES

      Chaque thème possède son propre réglage ON/OFF.
      Les réglages sont conservés séparément du thème choisi.
    */
    const savedThemeBackgrounds =
      tkiPersonalization.themeBackgrounds;

    tkiPersonalization.themeBackgrounds = {
      ...DEFAULT_PERSONALIZATION.themeBackgrounds,
      ...(
        savedThemeBackgrounds &&
        typeof savedThemeBackgrounds === "object"
          ? savedThemeBackgrounds
          : {}
      )
    };

    [
      "default",
      "halloween",
      "christmas",
      "newyear",
      "aid"
    ].forEach(function(theme) {
      tkiPersonalization.themeBackgrounds[theme] =
        tkiPersonalization.themeBackgrounds[theme] === true;
    });

    if (
      !["🖼️", "📷", "🎨", "🌄", "🔍"].includes(
        tkiPersonalization.imageIcon
      )
    ) {
      tkiPersonalization.imageIcon = "🖼️";
    }

    if (
      !["🌐", "🔎", "🛰️", "🌍", "📡"].includes(
        tkiPersonalization.webIcon
      )
    ) {
      tkiPersonalization.webIcon = "🌐";
    }

  } catch (error) {
    console.error(
      "Erreur chargement personnalisation :",
      error
    );

    tkiPersonalization = {
      ...DEFAULT_PERSONALIZATION
    };
  }
}


function saveTKIPersonalization() {
  try {
    localStorage.setItem(
      TKI_PERSONALIZATION_KEY,
      JSON.stringify(tkiPersonalization)
    );
  } catch (error) {
    console.error(
      "Impossible de sauvegarder la personnalisation :",
      error
    );

    if (tkiPersonalization.wallpaper) {
      tkiPersonalization.wallpaper = "";

      try {
        localStorage.setItem(
          TKI_PERSONALIZATION_KEY,
          JSON.stringify(tkiPersonalization)
        );
      } catch (secondError) {
        console.error(
          "Impossible de sauvegarder les réglages :",
          secondError
        );
      }
    }
  }
}


function applyTKIPersonalization() {
  const body = document.body;

  if (!body) {
    return;
  }

  body.classList.remove(
    "tki-theme-halloween",
    "tki-theme-christmas",
    "tki-theme-newyear",
    "tki-theme-aid"
  );

  const themeClass = {
    halloween: "tki-theme-halloween",
    christmas: "tki-theme-christmas",
    newyear: "tki-theme-newyear",
    aid: "tki-theme-aid"
  }[tkiPersonalization.theme];

  if (themeClass) {
    body.classList.add(themeClass);
  }

  /* FONDS D'ÉCRAN DES THÈMES */
  body.classList.remove(
    "tki-theme-background-halloween",
    "tki-theme-background-christmas",
    "tki-theme-background-newyear",
    "tki-theme-background-aid"
  );

  const activeTheme =
    tkiPersonalization.theme;

  if (
    activeTheme &&
    activeTheme !== "default" &&
    tkiPersonalization.themeBackgrounds &&
    tkiPersonalization.themeBackgrounds[activeTheme] === true
  ) {
    body.classList.add(
      "tki-theme-background-" +
      activeTheme
    );
  }

  if (isValidColor(tkiPersonalization.userBubbleColor)) {
    body.style.setProperty(
      "--tki-user-bubble",
      tkiPersonalization.userBubbleColor
    );
  } else {
    body.style.removeProperty("--tki-user-bubble");
  }

  if (isValidColor(tkiPersonalization.aiBubbleColor)) {
    body.style.setProperty(
      "--tki-ai-bubble",
      tkiPersonalization.aiBubbleColor
    );
  } else {
    body.style.removeProperty("--tki-ai-bubble");
  }

  if (isValidColor(tkiPersonalization.accentColor)) {
    body.style.setProperty(
      "--tki-accent",
      tkiPersonalization.accentColor
    );
  } else {
    body.style.removeProperty("--tki-accent");
  }

  if (
    isTKIPro() &&
    tkiPersonalization.wallpaper
  ) {
    body.classList.add("tki-custom-wallpaper");
    body.style.setProperty(
      "--tki-wallpaper",
      `url("${tkiPersonalization.wallpaper}")`
    );
  } else {
    body.classList.remove("tki-custom-wallpaper");
    body.style.removeProperty("--tki-wallpaper");
  }

  /* Conserver le réglage de flou du fond PRO, entre 0 et 100 px. */
  const savedWallpaperBlur = Number(tkiPersonalization.wallpaperBlur);
  const wallpaperBlur = Number.isFinite(savedWallpaperBlur)
    ? Math.max(0, Math.min(100, savedWallpaperBlur))
    : 0;
  body.style.setProperty("--tki-wallpaper-blur", wallpaperBlur + "px");

  if (imageButton) {
    imageButton.textContent =
      tkiPersonalization.imageIcon || "🖼️";
  }

  if (webSearchButton) {
    webSearchButton.textContent =
      tkiPersonalization.webIcon || "🌐";
  }
}


function syncCustomizationControls() {
  document
    .querySelectorAll(".custom-theme-option")
    .forEach(function(button) {
      const theme =
        button.dataset.customTheme ||
        button.dataset.theme ||
        "default";

      button.classList.toggle(
        "selected",
        theme === tkiPersonalization.theme
      );
    });

  document
    .querySelectorAll(".custom-bubble-color, .bubble-color-option")
    .forEach(function(button) {
      const colorKey =
        button.dataset.bubbleColor ||
        button.dataset.color ||
        "";

      const colorValue =
        TKI_BUBBLE_COLORS[colorKey] ||
        colorKey;

      button.classList.toggle(
        "selected",
        colorValue === tkiPersonalization.userBubbleColor
      );
    });

  /* SYNCHRONISER LES BOUTONS FOND D'ÉCRAN DES THÈMES */
  document
    .querySelectorAll(".theme-background-toggle")
    .forEach(function(button) {
      const theme =
        button.dataset.themeBackground ||
        "";

      const isEnabled =
        !!(
          tkiPersonalization.themeBackgrounds &&
          tkiPersonalization.themeBackgrounds[theme] === true
        );

      button.classList.toggle(
        "active",
        isEnabled
      );

      button.textContent =
        isEnabled ? "ON" : "OFF";
    });

  if (userBubbleColor) {
    userBubbleColor.value =
      isValidColor(tkiPersonalization.userBubbleColor)
        ? tkiPersonalization.userBubbleColor
        : "#C9A227";
  }

  if (aiBubbleColor) {
    aiBubbleColor.value =
      isValidColor(tkiPersonalization.aiBubbleColor)
        ? tkiPersonalization.aiBubbleColor
        : "#e0e0e0";
  }

  if (accentColor) {
    accentColor.value =
      isValidColor(tkiPersonalization.accentColor)
        ? tkiPersonalization.accentColor
        : "#111111";
  }

  if (imageIconSelect) {
    imageIconSelect.value =
      tkiPersonalization.imageIcon || "🖼️";
  }

  if (webIconSelect) {
    webIconSelect.value =
      tkiPersonalization.webIcon || "🌐";
  }

  updateCustomizationProUI();
}


function updateCustomizationProUI() {
  const proElements =
    document.querySelectorAll(
      ".custom-pro-option, .pro-only"
    );

  proElements.forEach(function(element) {
    if (isTKIPro()) {
      element.classList.remove("locked");
      element.style.opacity = "";
      element.removeAttribute("aria-disabled");
    } else {
      element.classList.add("locked");
      element.style.opacity = "0.55";
      element.setAttribute("aria-disabled", "true");
    }
  });

  document
    .querySelectorAll(".custom-pro-badge, .pro-badge")
    .forEach(function(label) {
      label.textContent = "⭐ PRO";
    });
}


function openCustomization() {
  if (!customizationModal) {
    return;
  }

  syncCustomizationControls();
  customizationModal.classList.add("open");
  customizationModal.setAttribute("aria-hidden", "false");
}


function closeCustomization() {
  if (!customizationModal) {
    return;
  }

  customizationModal.classList.remove("open");
  customizationModal.setAttribute("aria-hidden", "true");
}


/* THÈMES FREE */
document
  .querySelectorAll(".custom-theme-option")
  .forEach(function(button) {
    button.addEventListener("click", function() {
      tkiPersonalization.theme =
        button.dataset.customTheme ||
        button.dataset.theme ||
        "default";

      saveTKIPersonalization();
      applyTKIPersonalization();
      syncCustomizationControls();
    });
  });


/* COULEURS PRÉDÉFINIES FREE */
document
  .querySelectorAll(".custom-bubble-color, .bubble-color-option")
  .forEach(function(button) {
    button.addEventListener("click", function() {
      const key =
        button.dataset.bubbleColor ||
        button.dataset.color ||
        "";

      const color =
        TKI_BUBBLE_COLORS[key] || key;

      if (!color) {
        return;
      }

      tkiPersonalization.userBubbleColor = color;
      saveTKIPersonalization();
      applyTKIPersonalization();
      syncCustomizationControls();
    });
  });


/* COULEURS PERSONNALISÉES PRO */
if (userBubbleColor) {
  userBubbleColor.addEventListener("input", function() {
    if (!isTKIPro()) {
      syncCustomizationControls();
      alert(
        "Cette personnalisation est réservée à TKI Pro."
      );
      return;
    }

    tkiPersonalization.userBubbleColor =
      userBubbleColor.value;

    saveTKIPersonalization();
    applyTKIPersonalization();
  });
}


if (aiBubbleColor) {
  aiBubbleColor.addEventListener("input", function() {
    if (!isTKIPro()) {
      syncCustomizationControls();
      alert(
        "Cette personnalisation est réservée à TKI Pro."
      );
      return;
    }

    tkiPersonalization.aiBubbleColor =
      aiBubbleColor.value;

    saveTKIPersonalization();
    applyTKIPersonalization();
  });
}


if (accentColor) {
  accentColor.addEventListener("input", function() {
    if (!isTKIPro()) {
      syncCustomizationControls();
      alert(
        "La couleur d'accent personnalisée est réservée à TKI Pro."
      );
      return;
    }

    tkiPersonalization.accentColor =
      accentColor.value;

    saveTKIPersonalization();
    applyTKIPersonalization();
  });
}


/* FOND D'ÉCRAN PRO */
if (wallpaperButton && wallpaperInput) {
  wallpaperButton.addEventListener("click", function() {
    if (!isTKIPro()) {
      alert(
        "Le fond d'écran personnalisé est réservé à TKI Pro."
      );
      return;
    }

    wallpaperInput.click();
  });

  wallpaperInput.addEventListener("change", function() {
    if (!isTKIPro()) {
      wallpaperInput.value = "";
      return;
    }

    const file = wallpaperInput.files[0];

    if (!file) {
      return;
    }

    const maxWallpaperSize =
      2 * 1024 * 1024;

    if (file.size > maxWallpaperSize) {
      alert(
        "Le fond d'écran est trop grand. La taille maximale est de 2 Mo."
      );
      wallpaperInput.value = "";
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Veuillez sélectionner une image.");
      wallpaperInput.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
      tkiPersonalization.wallpaper =
        event.target.result;

      saveTKIPersonalization();
      applyTKIPersonalization();
    };

    reader.onerror = function() {
      alert("Impossible de lire le fond d'écran.");
    };

    reader.readAsDataURL(file);
  });
}


if (removeWallpaperButton) {
  removeWallpaperButton.addEventListener("click", function() {
    if (!isTKIPro()) {
      alert(
        "La personnalisation du fond est réservée à TKI Pro."
      );
      return;
    }

    tkiPersonalization.wallpaper = "";

    if (wallpaperInput) {
      wallpaperInput.value = "";
    }

    saveTKIPersonalization();
    applyTKIPersonalization();
  });
}


/* ICÔNES PRO */
if (imageIconSelect) {
  imageIconSelect.addEventListener("change", function() {
    if (!isTKIPro()) {
      syncCustomizationControls();
      alert(
        "Le changement d'icône est réservé à TKI Pro."
      );
      return;
    }

    tkiPersonalization.imageIcon =
      imageIconSelect.value || "🖼️";

    saveTKIPersonalization();
    applyTKIPersonalization();
  });
}


if (webIconSelect) {
  webIconSelect.addEventListener("change", function() {
    if (!isTKIPro()) {
      syncCustomizationControls();
      alert(
        "Le changement d'icône est réservé à TKI Pro."
      );
      return;
    }

    tkiPersonalization.webIcon =
      webIconSelect.value || "🌐";

    saveTKIPersonalization();
    applyTKIPersonalization();
  });
}


/* FONDS D'ÉCRAN DES THÈMES */
document
  .querySelectorAll(".theme-background-toggle")
  .forEach(function(button) {
    button.addEventListener("click", function(event) {
      event.stopPropagation();

      const theme =
        button.dataset.themeBackground ||
        "";

      if (
        !theme ||
        !Object.prototype.hasOwnProperty.call(
          DEFAULT_PERSONALIZATION.themeBackgrounds,
          theme
        )
      ) {
        return;
      }

      if (!tkiPersonalization.themeBackgrounds) {
        tkiPersonalization.themeBackgrounds = {
          ...DEFAULT_PERSONALIZATION.themeBackgrounds
        };
      }

      tkiPersonalization.themeBackgrounds[theme] =
        !tkiPersonalization.themeBackgrounds[theme];

      saveTKIPersonalization();
      applyTKIPersonalization();
      syncCustomizationControls();
    });
  });


/* BOUTON PERSONNALISATION */
if (customizationButton) {
  customizationButton.addEventListener("click", function(event) {
    event.stopPropagation();

    if (profilePanel) {
      profilePanel.classList.remove("open");
    }

    if (appearanceMenu) {
      appearanceMenu.classList.remove("open");
    }

    if (languageMenu) {
      languageMenu.classList.remove("open");
    }

    if (notificationMenu) {
      notificationMenu.classList.remove("open");
    }

    if (settingsMenu) {
      settingsMenu.classList.remove("open");
    }

    openCustomization();
  });
}


if (closeCustomizationButton) {
  closeCustomizationButton.addEventListener("click", function() {
    closeCustomization();
  });
}


if (customizationDoneButton) {
  customizationDoneButton.addEventListener("click", function() {
    saveTKIPersonalization();
    applyTKIPersonalization();
    closeCustomization();
  });
}


if (resetCustomizationButton) {
  resetCustomizationButton.addEventListener("click", function() {
    const confirmed = confirm(
      "Réinitialiser toute la personnalisation de TKI ?"
    );

    if (!confirmed) {
      return;
    }

    /* La réinitialisation complète remet aussi le thème en clair. */
    document.body.classList.remove("dark-mode");
    localStorage.setItem(TKI_APPEARANCE_KEY, "light");

    tkiPersonalization = {
      ...DEFAULT_PERSONALIZATION,
      themeBackgrounds: {
        ...DEFAULT_PERSONALIZATION.themeBackgrounds
      }
    };

    if (wallpaperInput) {
      wallpaperInput.value = "";
    }

    saveTKIPersonalization();
    applyTKIPersonalization();
    syncCustomizationControls();
  });
}


if (customizationModal) {
  customizationModal.addEventListener("click", function(event) {
    if (event.target === customizationModal) {
      closeCustomization();
    }
  });
}


loadTKIPersonalization();


function createTKIPlanIndicator() {

  if (
    tkiPlanIndicator
  ) {

    return;

  }


  tkiPlanIndicator =
    document.createElement(
      "div"
    );


  tkiPlanIndicator.id =
    "tkiPlanIndicator";


  tkiPlanIndicator.style.display =
    "none";

  tkiPlanIndicator.style.alignItems =
    "center";

  tkiPlanIndicator.style.justifyContent =
    "center";

  tkiPlanIndicator.style.gap =
    "6px";

  tkiPlanIndicator.style.fontSize =
    "13px";

  tkiPlanIndicator.style.fontWeight =
    "600";

  tkiPlanIndicator.style.padding =
    "5px 10px";

  tkiPlanIndicator.style.borderRadius =
    "999px";

  tkiPlanIndicator.style.background =
    "rgba(201, 162, 39, 0.12)";

  tkiPlanIndicator.style.color =
    "#a47c00";

  tkiPlanIndicator.style.whiteSpace =
    "nowrap";

  tkiPlanIndicator.style.userSelect =
    "none";


  if (
    profileButton &&
    profileButton.parentElement
  ) {

    profileButton.parentElement.insertBefore(
      tkiPlanIndicator,
      profileButton
    );

  } else {

    document.body.appendChild(
      tkiPlanIndicator
    );

  }

}


function updateTKIPlanIndicator(
  used,
  limit,
  plan = tkiPlan
) {

  createTKIPlanIndicator();

  tkiPlan =
    plan === "pro"
      ? "pro"
      : "free";


  if (
    tkiPlan === "pro"
  ) {

    tkiPlanIndicator.textContent =
      "⭐ TKI Pro";

    tkiPlanIndicator.style.display =
      "inline-flex";

    tkiPlanIndicator.style.background =
      "rgba(201, 162, 39, 0.12)";

    tkiPlanIndicator.style.color =
      "#a47c00";

    return;

  }


  tkiFreeUsed =
    Number(used) || 0;


  tkiFreeLimit =
    Number(limit) ||
    TKI_FREE_DEFAULT_LIMIT;


  tkiPlanIndicator.textContent =
    "TKI Free — " +
    tkiFreeUsed +
    "/" +
    tkiFreeLimit;


  tkiPlanIndicator.style.display =
    "inline-flex";


  if (
    tkiFreeUsed >=
    tkiFreeLimit
  ) {

    tkiPlanIndicator.style.background =
      "rgba(220, 53, 69, 0.12)";

    tkiPlanIndicator.style.color =
      "#dc3545";

  } else {

    tkiPlanIndicator.style.background =
      "rgba(201, 162, 39, 0.12)";

    tkiPlanIndicator.style.color =
      "#a47c00";

  }

}


function hideTKIPlanIndicator() {

  createTKIPlanIndicator();

  tkiPlanIndicator.style.display =
    "none";

  tkiPlan =
    "free";

  tkiFreeUsed =
    0;

  tkiFreeLimit =
    TKI_FREE_DEFAULT_LIMIT;

}


function updateUsageFromResponse(
  usage,
  plan
) {

  if (
    plan === "pro"
  ) {

    updateTKIPlanIndicator(
      0,
      null,
      "pro"
    );

    return;

  }


  tkiPlan =
    "free";


  if (
    !usage
  ) {

    updateTKIPlanIndicator(
      tkiFreeUsed,
      tkiFreeLimit,
      "free"
    );

    return;

  }


  updateTKIPlanIndicator(

    usage.used,

    usage.limit,

    "free"

  );

}




/* =========================
   GOOGLE LOGIN
========================= */

function notifyTKILogin(user) {
  return fetch(
    API_BASE_URL + "/api/login-notification",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: user.displayName || "Utilisateur"
      })
    }
  ).catch(function(error) {
    console.error("Erreur notification TKI :", error);
  });
}

function loginWithGoogleToken(idToken) {
  const credential =
    firebase.auth.GoogleAuthProvider.credential(idToken);

  auth.signInWithCredential(credential)
    .then(function(result) {
      return notifyTKILogin(result.user);
    })
    .catch(function(error) {
      console.error("Erreur connexion Google native :", error);
      alert("Impossible de se connecter avec Google.");
    });
}

googleLoginButton.addEventListener("click", function() {

  // Si l'utilisateur est déjà connecté : déconnexion
  if (auth.currentUser) {
    auth.signOut().catch(function(error) {
      console.error("Erreur déconnexion Google :", error);
      alert("Impossible de se déconnecter de Google.");
    });

    return;
  }

  // Connexion native dans l'application Android
  if (
    window.TKIAndroid &&
    typeof window.TKIAndroid.postMessage === "function"
  ) {

    window.TKIAndroid.onmessage = function(event) {
      let response;

      try {
        response = JSON.parse(event.data);
      } catch (error) {
        console.error("Réponse Android invalide :", error);
        alert("Réponse invalide de la connexion Android.");
        return;
      }

      if (
        response.type === "GOOGLE_ID_TOKEN" &&
        response.idToken
      ) {
        loginWithGoogleToken(response.idToken);

      } else if (
        response.type === "GOOGLE_SIGN_IN_ERROR"
      ) {
        console.error("Erreur Android :", response.message);
        alert("La connexion Google a échoué.");
      }
    };

    window.TKIAndroid.postMessage(
      JSON.stringify({
        type: "SIGN_IN_GOOGLE"
      })
    );

    return;
  }

  // Connexion classique dans un navigateur
  auth.signInWithPopup(googleProvider)
    .then(function(result) {
      return notifyTKILogin(result.user);
    })
    .catch(function(error) {
      console.error("Erreur connexion Google :", error);
      alert("Impossible de se connecter avec Google.");
    });

});



// Connexion Firebase avec Google ID Token natif
function loginWithGoogleToken(idToken) {

  const credential =
    firebase.auth.GoogleAuthProvider.credential(idToken);

  auth.signInWithCredential(credential)

    .then(function(result) {

      notifyTKILogin(result.user);

    })

    .catch(function(error) {

      console.error(
        "Erreur connexion Firebase Google :",
        error
      );

      alert(
        "Impossible de se connecter avec Google."
      );

    });

}


// Bouton Google
googleLoginButton.addEventListener(
  "click",
  function() {

    // Déconnexion si déjà connecté
    if (auth.currentUser) {

      auth.signOut()

        .catch(function(error) {

          console.error(
            "Erreur déconnexion Google :",
            error
          );

          alert(
            "Impossible de se déconnecter de Google."
          );

        });

      return;
    }


    // CONNEXION ANDROID NATIVE
    if (
      window.TKIAndroid &&
      typeof window.TKIAndroid.postMessage === "function"
    ) {

      window.TKIAndroid.onmessage = function(event) {

        let response;

        try {

          response = JSON.parse(event.data);

        } catch (error) {

          console.error(
            "Réponse Android invalide :",
            error
          );

          alert(
            "Erreur lors de la connexion Google."
          );

          return;
        }


        if (
          response.type === "GOOGLE_ID_TOKEN" &&
          response.idToken
        ) {

          window.TKIAndroid.onmessage = null;

          loginWithGoogleToken(response.idToken);

        }

        else if (
          response.type === "GOOGLE_SIGN_IN_ERROR"
        ) {

          window.TKIAndroid.onmessage = null;

          alert(
            "Impossible de se connecter avec Google."
          );

        }

      };


      window.TKIAndroid.postMessage(
        JSON.stringify({
          type: "SIGN_IN_GOOGLE"
        })
      );

      return;
    }


    // CONNEXION CLASSIQUE CHROME / NAVIGATEUR
    auth.signInWithPopup(googleProvider)

      .then(function(result) {

        notifyTKILogin(result.user);

      })

      .catch(function(error) {

        console.error(
          "Erreur connexion Google :",
          error
        );

        alert(
          "Impossible de se connecter avec Google."
        );

      });

  }
);



/* =========================
   AVATAR GOOGLE
========================= */

function updateProfileAvatar(
  user
) {

  if (!user) {

    profileAvatar.textContent =
      "👤";

    profileAvatar.style.backgroundImage =
      "none";

    profileAvatar.style.backgroundColor =
      "#eee";

    profileAvatar.style.color =
      "#111";

    profileButton.textContent =
      "👤";

    profileButton.style.backgroundImage =
      "none";

    return;

  }


  if (
    user.photoURL
  ) {

    profileAvatar.textContent =
      "";

    profileAvatar.style.backgroundImage =
      "url('" +
      user.photoURL +
      "')";

    profileAvatar.style.backgroundSize =
      "cover";

    profileAvatar.style.backgroundPosition =
      "center";

    profileAvatar.style.backgroundRepeat =
      "no-repeat";


    profileButton.textContent =
      "";

    profileButton.style.backgroundImage =
      "url('" +
      user.photoURL +
      "')";

    profileButton.style.backgroundSize =
      "cover";

    profileButton.style.backgroundPosition =
      "center";

    profileButton.style.backgroundRepeat =
      "no-repeat";

    return;

  }


  const name =
    user.displayName ||
    user.email ||
    "Utilisateur";


  const letter =
    name
      .trim()
      .charAt(0)
      .toUpperCase();


  profileAvatar.textContent =
    letter;

  profileAvatar.style.backgroundImage =
    "none";

  profileAvatar.style.backgroundColor =
    "#C9A227";

  profileAvatar.style.color =
    "white";

  profileAvatar.style.fontWeight =
    "bold";


  profileButton.textContent =
    letter;

  profileButton.style.backgroundImage =
    "none";

  profileButton.style.backgroundColor =
    "#C9A227";

  profileButton.style.color =
    "white";

  profileButton.style.fontWeight =
    "bold";

}


/* =========================
   CONVERSATIONS
========================= */

let conversations = [];

let currentConversationId =
  null;


let guestConversation =
  null;


/* =========================
   MÉMOIRE UTILISATEUR
========================= */

let userMemory = {};


async function loadUserMemory(
  user
) {

  userMemory = {};


  if (!user) {

    return;

  }


  try {

    const data =
      await apiFetch(
        "/api/memory"
      );


    const memoryRows =
      Array.isArray(
        data.memory
      )
        ? data.memory
        : [];


    memoryRows.forEach(
      function(row) {

        if (
          !row.category
        ) {

          return;

        }


        if (
          userMemory[
            row.category
          ] === undefined
        ) {

          userMemory[
            row.category
          ] =
            row.content || "";

        }

      }
    );


    const firstName =
      user.displayName
        ? user.displayName
            .trim()
            .split(" ")[0]
        : "";


    if (!firstName) {

      return;

    }


    const existingFirstName =
      memoryRows.find(
        function(row) {

          return (
            row.category ===
            "firstName"
          );

        }
      );


    if (
      !existingFirstName
    ) {

      await apiFetch(
        "/api/memory",
        {

          method:
            "POST",

          body:
            JSON.stringify({

              category:
                "firstName",

              content:
                firstName

            })

        }
      );


      userMemory.firstName =
        firstName;

    }

    else if (
      existingFirstName.content !==
      firstName
    ) {

      try {

        await apiFetch(

          "/api/memory/" +
          encodeURIComponent(
            existingFirstName.id
          ),

          {

            method:
              "DELETE"

          }

        );

      } catch (error) {

        console.error(
          "Impossible de supprimer l'ancien prénom :",
          error
        );

      }


      await apiFetch(
        "/api/memory",
        {

          method:
            "POST",

          body:
            JSON.stringify({

              category:
                "firstName",

              content:
                firstName

            })

        }
      );


      userMemory.firstName =
        firstName;

    }

  } catch (error) {

    console.error(
      "Erreur lors du chargement de la mémoire :",
      error
    );

    userMemory = {};

  }

}


/* =========================
   ID DISCUSSION ACTIVE
========================= */

function getCurrentConversationStorageKey(
  user
) {

  if (!user) {

    return null;

  }


  return (
    "tki_current_conversation_" +
    user.uid
  );

}


function saveCurrentConversationId() {

  const user =
    auth.currentUser;


  if (
    !user ||
    currentConversationId ===
      null
  ) {

    return;

  }


  const key =
    getCurrentConversationStorageKey(
      user
    );


  if (key) {

    localStorage.setItem(
      key,
      String(
        currentConversationId
      )
    );

  }

}


function getSavedCurrentConversationId(
  user
) {

  if (!user) {

    return null;

  }


  const key =
    getCurrentConversationStorageKey(
      user
    );


  if (!key) {

    return null;

  }


  return localStorage.getItem(
    key
  );

}


function clearSavedCurrentConversationId(
  user
) {

  if (!user) {

    return;

  }


  const key =
    getCurrentConversationStorageKey(
      user
    );


  if (key) {

    localStorage.removeItem(
      key
    );

  }

}


/* =========================
   CHARGER LES MESSAGES
========================= */

function normalizeSupabaseMessages(
  rows
) {

  return rows.map(
    function(row) {

      return {

        id:
          row.id,

        text:
          row.content || "",

        type:
          row.role === "user"
            ? "user-message"
            : "ai-message",

        image:
          row.image || null,

        sources:
          Array.isArray(
            row.sources
          )
            ? row.sources
            : [],

        created_at:
          row.created_at ||
          null

      };

    }
  );

}


async function loadConversationMessages(
  conversation
) {

  if (
    !auth.currentUser
  ) {

    return [];

  }


  const data =
    await apiFetch(

      "/api/conversations/" +
      encodeURIComponent(
        conversation.id
      ) +
      "/messages"

    );


  conversation.messages =
    normalizeSupabaseMessages(

      data.messages ||
      []

    );


  return conversation.messages;

}


/* =========================
   CHARGER LES CONVERSATIONS
========================= */

async function loadUserConversations(
  user
) {

  conversations = [];

  currentConversationId =
    null;

  messages.innerHTML =
    "";


  if (
    welcomeMessage
  ) {

    welcomeMessage.style.display =
      "";

  }


  renderConversationList();


  try {

    const data =
      await apiFetch(
        "/api/conversations"
      );


    if (
      !auth.currentUser ||
      auth.currentUser.uid !==
        user.uid
    ) {

      return;

    }


    const serverConversations =
      Array.isArray(
        data.conversations
      )
        ? data.conversations
        : [];


    conversations =
      serverConversations.map(
        function(conversation) {

          return {

            ...conversation,

            messages: []

          };

        }
      );


    await Promise.all(

      conversations.map(
        async function(conversation) {

          try {

            await loadConversationMessages(
              conversation
            );

          } catch (error) {

            console.error(
              "Impossible de charger les messages de la conversation " +
              conversation.id +
              " :",
              error
            );

            conversation.messages =
              [];

          }

        }
      )

    );


    conversations.sort(
      function(a, b) {

        const dateA =
          new Date(
            a.updated_at ||
            a.created_at ||
            0
          ).getTime();


        const dateB =
          new Date(
            b.updated_at ||
            b.created_at ||
            0
          ).getTime();


        return (
          dateB -
          dateA
        );

      }
    );


    renderConversationList();


    const savedConversationId =
      getSavedCurrentConversationId(
        user
      );


    if (
      savedConversationId
    ) {

      const savedConversation =
        conversations.find(
          function(conversation) {

            return (
              String(
                conversation.id
              ) ===
              String(
                savedConversationId
              )
            );

          }
        );


      if (
        savedConversation
      ) {

        openConversation(
          savedConversation.id
        );

      } else {

        clearSavedCurrentConversationId(
          user
        );

      }

    }

  } catch (error) {

    console.error(
      "Erreur lors du chargement des conversations :",
      error
    );


    conversations = [];


    renderConversationList();

  }

}


/* =========================
   CRÉER CONVERSATION
========================= */

async function createConversationOnSupabase(
  title
) {

  const data =
    await apiFetch(

      "/api/conversations",

      {

        method:
          "POST",

        body:
          JSON.stringify({

            title:
              title ||
              "Nouvelle conversation"

          })

      }

    );


  if (
    !data.conversation
  ) {

    throw new Error(
      "La conversation n'a pas été créée."
    );

  }


  return {

    ...data.conversation,

    messages: []

  };

}


/* =========================
   MODIFIER CONVERSATION
========================= */

async function saveConversation(
  conversation
) {

  if (
    !auth.currentUser ||
    !conversation ||
    !conversation.id
  ) {

    return;

  }


  try {

    await apiFetch(

      "/api/conversations/" +
      encodeURIComponent(
        conversation.id
      ),

      {

        method:
          "PUT",

        body:
          JSON.stringify({

            title:
              conversation.title ||
              "Nouvelle conversation",

            favorite:
              !!conversation.favorite

          })

      }

    );

  } catch (error) {

    console.error(
      "Erreur lors de la sauvegarde de la conversation :",
      error
    );

  }

}


/* =========================
   SUPPRIMER CONVERSATION
========================= */

async function deleteConversationFromSupabase(
  id
) {

  if (
    !auth.currentUser
  ) {

    return;

  }


  await apiFetch(

    "/api/conversations/" +
    encodeURIComponent(
      id
    ),

    {

      method:
        "DELETE"

    }

  );

}


/* =========================
   SAUVEGARDER UN MESSAGE
========================= */

async function saveMessageToSupabase(
  conversationId,
  message
) {

  if (
    !auth.currentUser
  ) {

    return;

  }


  const role =
    message.type ===
      "user-message"
      ? "user"
      : "model";


  await apiFetch(

    "/api/conversations/" +
    encodeURIComponent(
      conversationId
    ) +
    "/messages",

    {

      method:
        "POST",

      body:
        JSON.stringify({

          role:
            role,

          content:
            message.text ||
            "",

          image:
            message.image ||
            null,

          sources:
            Array.isArray(
              message.sources
            )
              ? message.sources
              : []

        })

    }

  );

}


/* =========================
   AUTHENTIFICATION
========================= */

auth.onAuthStateChanged(
  async function(user) {

    const username =
      document.querySelector(
        "#username"
      );


    if (user) {

      profileName.textContent =
        user.displayName ||
        translate("guestUser");


      profileEmail.textContent =
        user.email ||
        "";


      googleLoginButton.textContent =
        translate("logoutGoogle");


      updateProfileAvatar(
        user
      );


      /*
        AFFICHAGE IMMÉDIAT DU PLAN

        Dès que Firebase confirme que l'utilisateur
        est connecté, le badge Free apparaît
        immédiatement.

        Ensuite, TKI demande le vrai statut au serveur.
        Si le compte est Pro, le badge devient
        ⭐ TKI Pro dès que la réponse arrive.
      */

      updateTKIPlanIndicator(
        0,
        TKI_FREE_DEFAULT_LIMIT,
        "free"
      );

      applyTKIPersonalization();


      /*
        RÉCUPÉRATION DU VRAI PLAN
      */

      try {

        const planData =
          await apiFetch(
            "/api/user-plan"
          );


        const currentPlan =
          planData?.plan === "pro"
            ? "pro"
            : "free";


        if (
          currentPlan === "pro"
        ) {

          updateTKIPlanIndicator(
            0,
            null,
            "pro"
          );

        } else {

          updateTKIPlanIndicator(
            Number(
              planData?.used
            ) || 0,

            Number(
              planData?.limit
            ) ||
              TKI_FREE_DEFAULT_LIMIT,

            "free"
          );

        }


        applyTKIPersonalization();


      } catch (planError) {

        console.error(
          "Impossible de récupérer le plan TKI au chargement :",
          planError
        );


        /*
          En cas d'erreur, le badge Free reste
          visible au lieu de disparaître.
        */

        updateTKIPlanIndicator(
          0,
          TKI_FREE_DEFAULT_LIMIT,
          "free"
        );


        applyTKIPersonalization();

      }


      const firstName =
        user.displayName
          ? user.displayName
              .trim()
              .split(" ")[0]
          : translate("guestUser");


      if (username) {

        username.textContent =
          firstName;

      }


      guestConversation =
        null;


      await loadUserMemory(
        user
      );


      await loadUserConversations(
        user
      );


    } else {

      profileName.textContent =
        "Yacine";


      profileEmail.textContent =
        translate("myAccount");


      googleLoginButton.textContent =
        translate("loginGoogle");


      updateProfileAvatar(
        null
      );


      hideTKIPlanIndicator();


      if (username) {

        username.textContent =
          translate("welcomeHelper");

      }


      conversations = [];

      currentConversationId =
        null;

      guestConversation =
        null;

      userMemory = {};

      messages.innerHTML =
        "";


      if (
        welcomeMessage
      ) {

        welcomeMessage.style.display =
          "";

      }


      renderConversationList();

    }

  }
);


/* =========================
   CONSTRUIRE LA MÉMOIRE
========================= */

function buildConversationMemory(
  currentConversation
) {

  if (
    !auth.currentUser
  ) {

    return "";

  }


  let memoryContext =
    "";


  const previousConversations =
    conversations.filter(
      function(conversation) {

        return (

          String(
            conversation.id
          ) !==
          String(
            currentConversation.id
          ) &&

          Array.isArray(
            conversation.messages
          ) &&

          conversation.messages.length >
            0

        );

      }
    );


  previousConversations.forEach(
    function(conversation) {

      memoryContext +=
        "\n\n--- Conversation précédente ---\n";


      memoryContext +=
        "Titre : " +
        (
          conversation.title ||
          "Sans titre"
        ) +
        "\n";


      conversation.messages.forEach(
        function(message) {

          memoryContext +=
            (
              message.type ===
              "user-message"
                ? "Utilisateur"
                : "TKI"
            ) +
            " : " +
            (
              message.text ||
              ""
            ) +
            "\n";

        }
      );

    }
  );


  const maxMemoryLength =
    12000;


  if (
    memoryContext.length >
    maxMemoryLength
  ) {

    memoryContext =
      memoryContext.substring(
        memoryContext.length -
          maxMemoryLength
      );


    memoryContext =
      "\n[Début du contexte historique tronqué]\n" +
      memoryContext;

  }


  return memoryContext;

}


/* =========================
   ENVOYER
========================= */

async function sendMessage() {

  const text =
    input.value.trim();


  if (
    text === "" &&
    !selectedImage
  ) {

    return;

  }


  if (
    welcomeMessage
  ) {

    welcomeMessage.style.display =
      "none";

  }


  let conversation =
    getCurrentConversation();


  /* =========================
     INVITÉ
  ========================= */

  if (
    !auth.currentUser
  ) {

    if (
      !guestConversation
    ) {

      const title =
        text !== ""
          ? (
              text.length > 30
                ? text.substring(
                    0,
                    30
                  ) +
                  "..."
                : text
            )
          : "Analyse d'image";


      guestConversation = {

        id:
          "guest",

        title:
          title,

        messages: [],

        favorite:
          false

      };

    }


    conversation =
      guestConversation;


    currentConversationId =
      null;

  }


  /* =========================
     UTILISATEUR CONNECTÉ
  ========================= */

  if (
    auth.currentUser &&
    !conversation
  ) {

    const title =
      text !== ""
        ? (
            text.length > 30
              ? text.substring(
                  0,
                  30
                ) +
                "..."
              : text
          )
        : "Analyse d'image";


    try {

      conversation =
        await createConversationOnSupabase(
          title
        );

    } catch (error) {

      console.error(
        "Erreur création conversation :",
        error
      );


      alert(
        "Impossible de créer la conversation."
      );


      return;

    }


    conversations.unshift(
      conversation
    );


    currentConversationId =
      conversation.id;


    saveCurrentConversationId();


    renderConversationList();

  } else if (
    auth.currentUser &&
    conversation
  ) {

    saveCurrentConversationId();

  }


  /* =========================
     IMAGE
  ========================= */

  const imageToSend =
    selectedImage
      ? {

          mimeType:
            selectedImage.mimeType,

          data:
            selectedImage.data

        }
      : null;


  /* =========================
     MESSAGE UTILISATEUR
  ========================= */

  const userMessage = {

    text:
      text !== ""
        ? text
        : "Analyse cette image.",

    type:
      "user-message",

    image:
      selectedImage
        ? selectedImage.preview
        : null

  };


  conversation.messages.push(
    userMessage
  );


  addMessage(

    userMessage.text,

    "user-message",

    userMessage.image,

    []

  );


  input.value =
    "";


  selectedImage =
    null;


  imageInput.value =
    "";


  imagePreview.src =
    "";


  imagePreviewContainer.classList.remove(
    "show"
  );


  await sendMessageToGemini(

    text !== ""
      ? text
      : "Qu'est-ce qu'il y a sur cette image ?",

    conversation,

    imageToSend,

    userMessage

  );

}


/* =========================
   CONNECTER TKI À GEMINI
========================= */

async function sendMessageToGemini(
  userText,
  conversation,
  image = null,
  userMessage = null
) {

  const thinkingMessage =
    document.createElement(
      "div"
    );


  thinkingMessage.classList.add(
    "message",
    "ai-message"
  );


  thinkingMessage.textContent =
    webSearchEnabled
      ? "TKI recherche sur Internet…"
      : "TKI réfléchit…";


  messages.appendChild(
    thinkingMessage
  );


  messages.scrollTop =
    messages.scrollHeight;


  try {

    const conversationHistory =
      conversation.messages
        .slice(-30)
        .map(
          function(message) {

            return {

              role:
                message.type ===
                "user-message"
                  ? "user"
                  : "model",

              text:
                message.text ||
                ""

            };

          }
        );


    let memoryContext =
      "";


    if (
      auth.currentUser &&
      userMemory.firstName
    ) {

      memoryContext =
        "Mémoire utilisateur : Le prénom de l'utilisateur est " +
        userMemory.firstName +
        ".\n\n";

    }


    const previousConversationMemory =
      buildConversationMemory(
        conversation
      );


    if (
      previousConversationMemory
    ) {

      memoryContext +=
        "Historique des conversations précédentes de cet utilisateur. " +
        "Utilise ces informations uniquement lorsqu'elles sont pertinentes " +
        "pour répondre à la question actuelle.\n" +
        previousConversationMemory +
        "\n\n";

    }


    /* =========================
       REQUÊTE VERS RENDER
    ========================= */

    const requestBody = {

      conversationId:
        conversation.id,

      message:
        userText,

      memoryContext:
        memoryContext,

      conversationHistory:
        conversationHistory,

      webSearch:
        webSearchEnabled

    };


    /* =========================
       IMAGE
    ========================= */

    if (
      image
    ) {

      requestBody.image = {

        mimeType:
          image.mimeType,

        data:
          image.data

      };

    }


    console.log(
      "TKI /api/chat :",
      {
        conversationId:
          requestBody.conversationId,
        message:
          requestBody.message
      }
    );


    const response =
      await fetch(

        API_BASE_URL +
        "/api/chat",

        {

          method:
            "POST",

          headers:
            getApiHeaders(),

          body:
            JSON.stringify(
              requestBody
            )

        }

      );


    let data = {};


    try {

      data =
        await response.json();

    } catch (error) {

      data = {};

    }


    /* =========================
       LIMITE TKI FREE
    ========================= */

    if (
      response.status ===
      429 &&
      data.code ===
        "FREE_LIMIT_REACHED"
    ) {

      thinkingMessage.remove();


      if (
        conversation.messages.length >
        0 &&
        conversation.messages[
          conversation.messages.length - 1
        ] ===
          userMessage
      ) {

        conversation.messages.pop();

      }


      updateTKIPlanIndicator(

        data.used,

        data.limit

      );


      if (
        input.value.trim() === ""
      ) {

        input.value =
          userText;

      }


      const limitMessage =
        document.createElement(
          "div"
        );


      limitMessage.classList.add(
        "message",
        "ai-message"
      );


      limitMessage.innerHTML =
        "<strong>Limite TKI Free atteinte</strong><br><br>" +
        "Tu as atteint les " +
        data.limit +
        " messages gratuits autorisés dans cette conversation.<br><br>" +
        "Tu peux continuer avec TKI Pro.";


      messages.appendChild(
        limitMessage
      );


      messages.scrollTop =
        messages.scrollHeight;


      return;

    }


    /* =========================
       AUTRES ERREURS SERVEUR
    ========================= */

    if (
      !response.ok
    ) {

      throw new Error(

        data.error ||
        data.message ||
        "Erreur du serveur"

      );

    }


    thinkingMessage.remove();


    /* =========================
       COMPTEUR FREE
    ========================= */

    updateUsageFromResponse(
      data.usage,
      data.plan
    );


    /* =========================
       RÉPONSE TKI
    ========================= */

    const aiResponse =
      data.reply ||
      "Je n'ai pas reçu de réponse.";


    const aiMessage = {

      text:
        aiResponse,

      type:
        "ai-message",

      sources:
        Array.isArray(
          data.sources
        )
          ? data.sources
          : []

    };


    conversation.messages.push(
      aiMessage
    );


    addMessage(

      aiResponse,

      "ai-message",

      null,

      aiMessage.sources

    );

    handleResponseCompleted(aiResponse);

    /* =========================
       SAUVEGARDE SUPABASE
    ========================= */

    if (
      auth.currentUser
    ) {

      try {

        if (
          userMessage
        ) {

          await saveMessageToSupabase(

            conversation.id,

            userMessage

          );

        }


        await saveMessageToSupabase(

          conversation.id,

          aiMessage

        );


      } catch (error) {

        console.error(
          "Erreur sauvegarde messages :",
          error
        );

      }

    }


  } catch (error) {

    console.error(
      "Erreur TKI :",
      error
    );


    thinkingMessage.remove();


    const errorMessage =
      "Désolé, une erreur technique est survenue.";


    addMessage(

      errorMessage,

      "ai-message",

      null,

      []

    );

  }

}


/* =========================
   MARKDOWN TKI
========================= */

function escapeHtml(
  text
) {

  return String(
    text
  )

    .replace(
      /&/g,
      "&amp;"
    )

    .replace(
      /</g,
      "&lt;"
    )

    .replace(
      />/g,
      "&gt;"
    )

    .replace(
      /"/g,
      "&quot;"
    )

    .replace(
      /'/g,
      "&#039;"
    );

}


function renderMarkdown(
  text
) {

  let html =
    escapeHtml(
      text || ""
    );


  const codeBlocks =
    [];


  html =
    html.replace(

      /```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g,

      function(
        match,
        language,
        code
      ) {

        const index =
          codeBlocks.length;


        codeBlocks.push(

          '<pre class="tki-code-block"><code>' +

          code.trim() +

          '</code></pre>'

        );


        return (

          "___TKI_CODE_BLOCK_" +

          index +

          "___"

        );

      }

    );


  html =
    html.replace(
      /^### (.+)$/gm,
      "<h4>$1</h4>"
    );


  html =
    html.replace(
      /^## (.+)$/gm,
      "<h3>$1</h3>"
    );


  html =
    html.replace(
      /^# (.+)$/gm,
      "<h2>$1</h2>"
    );


  html =
    html.replace(

      /`([^`\n]+)`/g,

      '<code class="tki-inline-code">$1</code>'

    );


  html =
    html.replace(
      /\*\*(.+?)\*\*/g,
      "<strong>$1</strong>"
    );


  html =
    html.replace(

      /(^|[^*])\*([^*\n]+)\*(?!\*)/g,

      "$1<em>$2</em>"

    );


  html =
    html.replace(
      /^[-*] (.+)$/gm,
      "<li>$1</li>"
    );


  html =
    html.replace(

      /((?:<li>.*<\/li>)+)/g,

      "<ul>$1</ul>"

    );


  html =
    html.replace(

      /^\d+\. (.+)$/gm,

      "<li>$1</li>"

    );


  html =
    html.replace(

      /((?:<li>.*<\/li>)+)/g,

      "<ol>$1</ol>"

    );


  html =
    html.replace(
      /\n{2,}/g,
      "<br><br>"
    );


  html =
    html.replace(
      /\n/g,
      "<br>"
    );


  codeBlocks.forEach(
    function(
      codeBlock,
      index
    ) {

      html =
        html.replace(

          "___TKI_CODE_BLOCK_" +
          index +
          "___",

          codeBlock

        );

    }
  );


  return html;

}


/* =========================
   AFFICHER MESSAGE
========================= */

function addMessage(
  text,
  className,
  image = null,
  sources = []
) {

  const message =
    document.createElement(
      "div"
    );


  message.classList.add(
    "message",
    className
  );


  if (
    image &&
    className ===
      "user-message"
  ) {

    const imageElement =
      document.createElement(
        "img"
      );


    imageElement.src =
      image;


    imageElement.classList.add(
      "message-image"
    );


    imageElement.alt =
      "Image envoyée à TKI";


    message.appendChild(
      imageElement
    );

  }


  if (
    className ===
      "ai-message"
  ) {

    message.innerHTML +=
      renderMarkdown(
        text
      );

  } else {

    const textElement =
      document.createElement(
        "span"
      );


    textElement.textContent =
      text;


    message.appendChild(
      textElement
    );

  }


  if (
    className ===
      "ai-message" &&
    Array.isArray(sources) &&
    sources.length > 0
  ) {

    const sourcesContainer =
      document.createElement(
        "div"
      );


    sourcesContainer.classList.add(
      "web-sources"
    );


    const sourcesTitle =
      document.createElement(
        "div"
      );


    sourcesTitle.classList.add(
      "web-sources-title"
    );


    sourcesTitle.textContent =
      translate("sourcesUsed");


    sourcesContainer.appendChild(
      sourcesTitle
    );


    sources.forEach(
      function(source) {

        if (
          !source ||
          !source.url
        ) {

          return;

        }


        const link =
          document.createElement(
            "a"
          );


        link.classList.add(
          "web-source-link"
        );


        link.href =
          source.url;


        link.target =
          "_blank";


        link.rel =
          "noopener noreferrer";


        link.textContent =
          source.title ||
          source.url;


        sourcesContainer.appendChild(
          link
        );

      }
    );


    message.appendChild(
      sourcesContainer
    );

  }


  messages.appendChild(
    message
  );


  messages.scrollTop =
    messages.scrollHeight;

}


/* =========================
   NOUVELLE DISCUSSION
========================= */

newChatButton.addEventListener(
  "click",
  function() {

    currentConversationId =
      null;


    if (
      !auth.currentUser
    ) {

      guestConversation =
        null;

    }


    const user =
      auth.currentUser;


    if (user) {

      clearSavedCurrentConversationId(
        user
      );

    }


    messages.innerHTML =
      "";


    input.value =
      "";


    selectedImage =
      null;


    imageInput.value =
      "";


    imagePreview.src =
      "";


    imagePreviewContainer.classList.remove(
      "show"
    );


    if (
      welcomeMessage
    ) {

      welcomeMessage.style.display =
        "";

    }


    input.focus();


    sidebar.classList.remove(
      "open"
    );

  }
);


/* =========================
   MENU LATÉRAL
========================= */

menuButton.addEventListener(
  "click",
  function(event) {

    event.stopPropagation();


    sidebar.classList.toggle(
      "open"
    );

  }
);


/* =========================
   HISTORIQUE
========================= */

function renderConversationList() {

  conversationList.innerHTML = "";
  if (favoriteConversationList) favoriteConversationList.innerHTML = "";


  if (
    !auth.currentUser
  ) {

    return;

  }


  conversations.forEach(
    function(conversation) {

      const container =
        document.createElement(
          "div"
        );


      container.classList.add(
        "conversation-item"
      );


      container.style.display =
        "flex";


      container.style.alignItems =
        "center";


      container.style.width =
        "100%";


      const button =
        document.createElement(
          "button"
        );


      button.classList.add(
        "conversation"
      );


      button.textContent =
        (
          conversation.favorite
            ? "⭐ "
            : ""
        ) +
        (
          conversation.title ||
          translate("untitledConversation")
        );


      button.style.flex =
        "1";


      button.addEventListener(
        "click",
        function() {

          openConversation(
            conversation.id
          );

        }
      );


      const moreButton =
        document.createElement(
          "button"
        );


      moreButton.classList.add(
        "conversation-more"
      );


      moreButton.textContent =
        "⋯";


      moreButton.style.background =
        "none";


      moreButton.style.border =
        "none";


      moreButton.style.cursor =
        "pointer";


      moreButton.style.fontSize =
        "20px";


      moreButton.style.padding =
        "5px 10px";


      const menu =
        document.createElement(
          "div"
        );


      menu.classList.add(
        "conversation-menu"
      );


      menu.style.display =
        "none";


      menu.style.position =
        "absolute";


      menu.style.zIndex =
        "1000";


      menu.style.background =
        "white";


      menu.style.borderRadius =
        "10px";


      menu.style.padding =
        "6px";


      menu.style.boxShadow =
        "0 4px 15px rgba(0,0,0,0.15)";


      const favoriteButton =
        document.createElement(
          "button"
        );


      favoriteButton.textContent =
        conversation.favorite
          ? translate("removeFavorite")
          : translate("addFavorite");


      favoriteButton.style.display =
        "block";


      favoriteButton.style.width =
        "100%";


      favoriteButton.style.border =
        "none";


      favoriteButton.style.background =
        "none";


      favoriteButton.style.padding =
        "9px";


      favoriteButton.style.cursor =
        "pointer";


      favoriteButton.style.textAlign =
        "left";


      favoriteButton.addEventListener(
        "click",
        function(event) {

          event.stopPropagation();


          conversation.favorite =
            !conversation.favorite;


          menu.style.display =
            "none";


          renderConversationList();


          saveConversation(
            conversation
          );

        }
      );


      const renameButton =
        document.createElement(
          "button"
        );


      renameButton.textContent =
        translate("renameConversation");


      renameButton.style.display =
        "block";


      renameButton.style.width =
        "100%";


      renameButton.style.border =
        "none";


      renameButton.style.background =
        "none";


      renameButton.style.padding =
        "9px";


      renameButton.style.cursor =
        "pointer";


      renameButton.style.textAlign =
        "left";


      renameButton.addEventListener(
        "click",
        function(event) {

          event.stopPropagation();


          const newTitle =
            prompt(

              translate("renamePrompt"),

              conversation.title

            );


          if (
            newTitle !== null &&
            newTitle.trim() !== ""
          ) {

            conversation.title =
              newTitle.trim();


            renderConversationList();


            saveConversation(
              conversation
            );

          }


          menu.style.display =
            "none";

        }
      );


      const deleteButton =
        document.createElement(
          "button"
        );


      deleteButton.textContent =
        translate("deleteConversation");


      deleteButton.style.display =
        "block";


      deleteButton.style.width =
        "100%";


      deleteButton.style.border =
        "none";


      deleteButton.style.background =
        "none";


      deleteButton.style.padding =
        "9px";


      deleteButton.style.cursor =
        "pointer";


      deleteButton.style.textAlign =
        "left";


      deleteButton.style.color =
        "red";


      deleteButton.addEventListener(
        "click",
        async function(event) {

          event.stopPropagation();


          const confirmed =
            confirm(
              translate("deleteConfirm")
            );


          if (!confirmed) {

            return;

          }


          try {

            if (
              auth.currentUser
            ) {

              await deleteConversationFromSupabase(
                conversation.id
              );

            }


            conversations =
              conversations.filter(
                function(item) {

                  return (
                    String(
                      item.id
                    ) !==
                    String(
                      conversation.id
                    )
                  );

                }
              );


            if (
              String(
                currentConversationId
              ) ===
              String(
                conversation.id
              )
            ) {

              currentConversationId =
                null;


              const user =
                auth.currentUser;


              if (user) {

                clearSavedCurrentConversationId(
                  user
                );

              }


              messages.innerHTML =
                "";


              input.value =
                "";


              if (
                welcomeMessage
              ) {

                welcomeMessage.style.display =
                  "";

              }

            }


            renderConversationList();


          } catch (error) {

            console.error(
              "Erreur suppression conversation :",
              error
            );


            alert(
              translate("deleteError")
            );

          }

        }
      );


      menu.appendChild(
        favoriteButton
      );


      menu.appendChild(
        renameButton
      );


      menu.appendChild(
        deleteButton
      );


      moreButton.addEventListener(
        "click",
        function(event) {

          event.stopPropagation();


          document
            .querySelectorAll(
              ".conversation-menu"
            )
            .forEach(
              function(otherMenu) {

                if (
                  otherMenu !==
                  menu
                ) {

                  otherMenu.style.display =
                    "none";

                }

              }
            );


          menu.style.display =
            menu.style.display ===
            "none"
              ? "block"
              : "none";

        }
      );


      menu.addEventListener(
        "click",
        function(event) {

          event.stopPropagation();

        }
      );


      container.style.position =
        "relative";


      container.appendChild(
        button
      );


      container.appendChild(
        moreButton
      );


      container.appendChild(
        menu
      );


      const targetList = conversation.favorite && favoriteConversationList
        ? favoriteConversationList
        : conversationList;

      targetList.appendChild(container);

    }
  );

}


/* =========================
   OUVRIR DISCUSSION
========================= */

async function openConversation(
  id
) {

  if (
    !auth.currentUser
  ) {

    return;

  }


  const conversation =
    conversations.find(
      function(item) {

        return (
          String(
            item.id
          ) ===
          String(
            id
          )
        );

      }
    );


  if (!conversation) {

    return;

  }


  currentConversationId =
    conversation.id;


  saveCurrentConversationId();


  messages.innerHTML =
    "";


  if (
    welcomeMessage
  ) {

    welcomeMessage.style.display =
      "none";

  }


  try {

    await loadConversationMessages(
      conversation
    );

  } catch (error) {

    console.error(
      "Erreur chargement conversation :",
      error
    );


    alert(
      "Impossible de charger cette conversation."
    );


    return;

  }


  conversation.messages.forEach(
    function(message) {

      addMessage(

        message.text,

        message.type,

        message.image ||
          null,

        message.sources ||
          []

      );

    }
  );


  sidebar.classList.remove(
    "open"
  );


  renderConversationList();

}


/* =========================
   RÉCUPÉRER DISCUSSION
========================= */

function getCurrentConversation() {

  if (
    !auth.currentUser
  ) {

    return guestConversation;

  }


  return conversations.find(
    function(conversation) {

      return (
        String(
          conversation.id
        ) ===
        String(
          currentConversationId
        )
      );

    }
  );

}


/* =========================
   PROFIL
========================= */

profileButton.addEventListener(
  "click",
  function(event) {

    event.stopPropagation();


    profilePanel.classList.toggle(
      "open"
    );

  }
);


/* =========================
   APPARENCE
========================= */

appearanceButton.addEventListener(
  "click",
  function(event) {

    event.stopPropagation();


    appearanceMenu.classList.toggle(
      "open"
    );


    languageMenu.classList.remove(
      "open"
    );


    notificationMenu.classList.remove(
      "open"
    );


    settingsMenu.classList.remove(
      "open"
    );

  }
);


lightTheme.addEventListener(
  "click",
  function() {
    document.body.classList.remove(
      "dark-mode"
    );

    localStorage.setItem(
      TKI_APPEARANCE_KEY,
      "light"
    );
  }
);

darkTheme.addEventListener(
  "click",
  function() {
    document.body.classList.add(
      "dark-mode"
    );

    localStorage.setItem(
      TKI_APPEARANCE_KEY,
      "dark"
    );
  }
);


/* =========================
   LANGUE
========================= */

languageButton.addEventListener(
  "click",
  function(event) {

    event.stopPropagation();


    languageMenu.classList.toggle(
      "open"
    );


    appearanceMenu.classList.remove(
      "open"
    );


    notificationMenu.classList.remove(
      "open"
    );


    settingsMenu.classList.remove(
      "open"
    );

  }
);


document
  .querySelectorAll(
    ".language-option"
  )
  .forEach(
    function(option) {

      option.addEventListener(
        "click",
        function() {

          const selectedLanguage = option.dataset.language;
          if (["fr", "en", "nl", "es", "de"].includes(selectedLanguage)) {
            appSettings.language = selectedLanguage;
            saveAppSettings();
            applyAppSettings();
          }

          languageMenu.classList.remove("open");

        }
      );

    }
  );


/* =========================
   NOTIFICATIONS
========================= */

notificationButton.addEventListener(
  "click",
  function(event) {

    event.stopPropagation();


    notificationMenu.classList.toggle(
      "open"
    );


    appearanceMenu.classList.remove(
      "open"
    );


    languageMenu.classList.remove(
      "open"
    );


    settingsMenu.classList.remove(
      "open"
    );

  }
);


/* =========================
   PARAMÈTRES
========================= */

settingsButton.addEventListener(
  "click",
  function(event) {

    event.stopPropagation();


    settingsMenu.classList.toggle(
      "open"
    );


    appearanceMenu.classList.remove(
      "open"
    );


    languageMenu.classList.remove(
      "open"
    );


    notificationMenu.classList.remove(
      "open"
    );

  }
);


/* =========================
   ON / OFF DES PRÉFÉRENCES
========================= */
document.querySelectorAll(".toggle[data-setting]").forEach(function(toggle) {
  toggle.addEventListener("click", async function() {
    const key = toggle.dataset.setting;
    if (!Object.prototype.hasOwnProperty.call(DEFAULT_APP_SETTINGS, key)) return;

    const willEnable = appSettings[key] !== true;
    if (willEnable && (key === "general" || key === "responses")) {
      const permissionGranted = await askForNotificationPermission();
      if (!permissionGranted) {
        if (key === "responses") appSettings.responses = false;
        if (key === "general") appSettings.general = false;
        saveAppSettings();
        syncAppSettingsControls();
        return;
      }
    }

    appSettings[key] = willEnable;
    saveAppSettings();
    applyAppSettings();
  });
});

/* =========================
   TAILLE DU TEXTE
========================= */
function updateTextSize(value) {
  if (!["small", "normal", "large"].includes(value)) return;
  appSettings.textSize = value;
  saveAppSettings();
  applyAppSettings();
}

if (textSize) {
  textSize.addEventListener("change", function() {
    updateTextSize(textSize.value);
  });
}

if (settingsModalTextSize) {
  settingsModalTextSize.addEventListener("change", function() {
    updateTextSize(settingsModalTextSize.value);
  });
}

if (settingsModalLanguage) {
  settingsModalLanguage.addEventListener("change", function() {
    const selectedLanguage = settingsModalLanguage.value;
    if (["fr", "en", "nl", "es", "de"].includes(selectedLanguage)) {
      appSettings.language = selectedLanguage;
      saveAppSettings();
      applyAppSettings();
    }
  });
}

/* =========================
   OUVRIR / FERMER LES PARAMÈTRES COMPLETS
========================= */
if (sidebarSettingsButton) {
  sidebarSettingsButton.addEventListener("click", function(event) {
    event.stopPropagation();
    openSettingsModal();
  });
}

if (closeSettingsModalButton) {
  closeSettingsModalButton.addEventListener("click", closeSettingsModal);
}

if (settingsModal) {
  settingsModal.addEventListener("click", function(event) {
    if (event.target === settingsModal) closeSettingsModal();
  });
}

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape" && settingsModal && settingsModal.classList.contains("open")) {
    closeSettingsModal();
  }
});

/* =========================
   RÉINITIALISER LES PRÉFÉRENCES
========================= */
function handleResetSettings() {
  resetAppSettings();
}

if (resetSettings) resetSettings.addEventListener("click", handleResetSettings);
if (settingsModalResetButton) settingsModalResetButton.addEventListener("click", handleResetSettings);

/* =========================
   CLIQUER AILLEURS
========================= */

document.addEventListener(
  "click",
  function(event) {

    if (
      !profilePanel.contains(
        event.target
      ) &&
      event.target !==
        profileButton
    ) {

      profilePanel.classList.remove(
        "open"
      );

    }


    document
      .querySelectorAll(
        ".conversation-menu"
      )
      .forEach(
        function(menu) {

          menu.style.display =
            "none";

        }
      );

  }
);


/* =========================
   ENVOYER LE MESSAGE
========================= */

sendButton.addEventListener(
  "click",
  function() {

    sendMessage();

  }
);


/* =========================
   ENTRÉE POUR ENVOYER
========================= */

input.addEventListener(
  "keydown",
  function(event) {

    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {

      event.preventDefault();

      sendMessage();

    }

  }
);


/* =========================
   APPLICATION DES PRÉFÉRENCES ET PERSONNALISATION
========================= */

applyAppSettings();
applyTKIPersonalization();
