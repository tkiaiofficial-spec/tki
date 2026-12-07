* {
  box-sizing: border-box;
}

html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
}

body {
  font-family: Arial, sans-serif;
  background: #f5f5f7;
  color: #111;
  overflow: hidden;

  --tki-user-bubble: #C9A227;
  --tki-ai-bubble: #e0e0e0;
  --tki-accent: #111;
}

.app {
  width: 100%;
  height: 100vh;
}


/* =========================
   BARRE DU HAUT
========================= */

.topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;

  height: 70px;

  padding: 10px 20px 10px 75px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  background: white;

  border-bottom: 1px solid #e8e8e8;

  z-index: 900;
}

.logo {
  font-size: 26px;
  font-weight: 800;

  letter-spacing: 1px;

  cursor: pointer;
}


/* =========================
   PROFIL
========================= */

.profile {
  width: 45px;
  height: 45px;

  border: none;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  background: #f1f1f1;

  font-size: 20px;

  cursor: pointer;

  transition: 0.2s;
}

.profile:hover {
  transform: scale(1.05);
  background: #e7e7e9;
}


/* =========================
   MENU
========================= */

.menu-button {
  position: fixed;

  top: 15px;
  left: 15px;

  width: 45px;
  height: 45px;

  border: none;
  border-radius: 14px;

  background: white;

  font-size: 22px;

  cursor: pointer;

  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);

  z-index: 1002;
}


/* =========================
   SIDEBAR
========================= */

.sidebar {
  position: fixed;

  top: 0;
  left: -280px;

  width: 260px;
  height: 100vh;

  padding: 90px 15px 20px;

  background: #fafafa;

  border-right: 1px solid #e8e8e8;

  transition: left 0.25s ease;

  overflow-y: hidden;

  /* Le volet passe au-dessus des décorations */
  z-index: 1001;
}

.sidebar.open {
  left: 0;
  overflow-y: auto;
}

.sidebar.open {
  left: 0;
}

.new-chat {
  width: 100%;

  padding: 13px;

  border: none;
  border-radius: 18px;

  background: #111;
  color: white;

  font-size: 15px;

  cursor: pointer;
}

.history-title {
  margin: 25px 10px 10px;

  color: #888;

  font-size: 13px;
}

.conversation {
  width: 100%;

  padding: 12px;

  margin-bottom: 5px;

  border: none;
  border-radius: 14px;

  background: transparent;

  text-align: left;

  cursor: pointer;

  font-size: 14px;
}

.conversation:hover {
  background: #ededed;
}


/* =========================
   CHAT
========================= */

.chat {
  position: fixed;

  top: 70px;
  left: 0;
  right: 0;
  bottom: 0;

  padding: 0 25px 20px;

  display: flex;

  flex-direction: column;
}


/* =========================
   ACCUEIL
========================= */

.welcome {
  text-align: left;

  margin-top: 25px;
  margin-bottom: 35px;

  width: 100%;
}

.welcome h1 {
  margin: 0;

  font-size: 38px;

  font-weight: 700;
}

.welcome p {
  margin: 0;

  color: #777;

  font-size: 18px;
}


/* =========================
   MESSAGES
========================= */

.messages {
  flex: 1;

  min-height: 0;

  width: 100%;

  max-width: 850px;

  margin: 0 auto;

  overflow-y: auto;

  padding: 10px 0;
}

.message {
  max-width: 75%;

  padding: 15px 19px;

  margin-bottom: 16px;

  border-radius: 20px;

  line-height: 1.65;

  font-size: 17px;

  word-wrap: break-word;
}

.ai-message {
  white-space: pre-wrap;
}

.user-message {
  margin-left: auto;

  background: var(--tki-user-bubble);

  color: white;

  border-bottom-right-radius: 6px;
}

.ai-message {
  margin-right: auto;

  background: var(--tki-ai-bubble);

  color: #222;

  border: 1px solid #d0d0d0;

  border-bottom-left-radius: 6px;
}


/* =========================
   BARRE DE QUESTION
========================= */

.input-box {
  width: 100%;

  max-width: 850px;

  margin: 10px auto 0;

  flex-shrink: 0;

  display: flex;

  align-items: center;

  gap: 10px;

  padding: 10px 12px 10px 20px;

  background: white;

  border: 1px solid #ddd;

  border-radius: 25px;

  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);

  position: relative;

  z-index: 1001;
}

.input-box input {
  flex: 1;

  min-width: 0;

  border: none;

  outline: none;

  font-size: 16px;

  background: transparent;
}

.send {
  width: 42px;
  height: 42px;

  min-width: 42px;

  border: none;

  border-radius: 50%;

  background: var(--tki-accent);

  color: white;

  font-size: 18px;

  cursor: pointer;

  flex-shrink: 0;

  display: flex;

  align-items: center;
  justify-content: center;
}


/* =========================
   AJOUT IMAGE
========================= */

.image-button {
  width: 40px;
  height: 40px;

  min-width: 40px;

  flex-shrink: 0;

  border: none;

  border-radius: 50%;

  background: transparent;

  font-size: 20px;

  cursor: pointer;

  display: flex;

  align-items: center;
  justify-content: center;

  transition: 0.2s;
}

.image-button:hover {
  background: #eeeeee;

  transform: scale(1.05);
}


/* =========================
   RECHERCHE INTERNET
========================= */

.web-search-button {
  width: 40px;

  height: 40px;

  min-width: 40px;

  flex-shrink: 0;

  border: none;

  border-radius: 50%;

  background: transparent;

  font-size: 20px;

  cursor: pointer;

  display: flex;

  align-items: center;
  justify-content: center;

  transition:
    0.2s,
    background 0.2s;
}

.web-search-button:hover {
  background: #eeeeee;

  transform: scale(1.05);
}

.web-search-button.active {
  background: #111;

  color: white;

  transform: scale(1.05);
}

.web-search-button.active:hover {
  background: #222;
}


/* =========================
   APERÇU IMAGE
========================= */

.image-preview-container {
  position: relative;

  display: none;

  width: 100%;

  max-width: 850px;

  margin: 8px auto 0;

  padding: 8px;

  background: white;

  border: 1px solid #ddd;

  border-radius: 15px;

  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
}

.image-preview-container.show {
  display: flex;

  align-items: center;

  width: fit-content;

  max-width: 850px;

  margin-left: auto;
  margin-right: auto;
}

.image-preview {
  display: block;

  max-width: 180px;
  max-height: 140px;

  border-radius: 10px;

  object-fit: contain;
}

.remove-image-button {
  position: absolute;

  top: -8px;
  right: -8px;

  width: 26px;
  height: 26px;

  border: none;

  border-radius: 50%;

  background: #111;

  color: white;

  font-size: 13px;

  cursor: pointer;

  display: flex;

  align-items: center;
  justify-content: center;
}

.remove-image-button:hover {
  transform: scale(1.05);
}


/* =========================
   IMAGE DANS MESSAGE
========================= */

.message-image {
  display: block;

  max-width: 300px;
  max-height: 300px;

  margin-bottom: 8px;

  border-radius: 14px;

  object-fit: contain;
}


/* =========================
   SOURCES INTERNET
========================= */

.web-sources {
  margin-top: 12px;

  padding-top: 10px;

  border-top: 1px solid #d0d0d0;

  font-size: 13px;
}

.web-sources-title {
  margin-bottom: 7px;

  font-weight: bold;
}

.web-source-link {
  display: block;

  margin-top: 5px;

  color: #555;

  text-decoration: none;

  overflow: hidden;

  text-overflow: ellipsis;

  white-space: nowrap;
}

.web-source-link:hover {
  text-decoration: underline;
}


/* =========================
   PANNEAU PROFIL
========================= */

.profile-panel {
  position: fixed;

  top: 70px;
  right: 20px;

  width: 280px;

  max-height: calc(100vh - 85px);

  overflow-y: auto;

  padding: 15px;

  background: white;

  border-radius: 20px;

  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.15);

  z-index: 1100;

  display: none;
}

.profile-panel.open {
  display: block;
}

.profile-header {
  display: flex;

  align-items: center;

  gap: 12px;

  padding: 10px;
}

.profile-avatar {
  width: 45px;
  height: 45px;

  border-radius: 50%;

  background: #eee;

  display: flex;

  align-items: center;
  justify-content: center;

  font-size: 20px;
}

.profile-header p {
  margin: 3px 0 0;

  font-size: 13px;

  opacity: 0.6;
}

.profile-separator {
  height: 1px;

  background: #eee;

  margin: 8px 0;
}

.profile-option {
  width: 100%;

  padding: 13px;

  border: none;

  border-radius: 12px;

  background: transparent;

  text-align: left;

  font-size: 15px;

  cursor: pointer;
}

.profile-option:hover {
  background: #f2f2f2;
}


/* =========================
   SOUS-MENUS
========================= */

.appearance-menu,
.language-menu,
.notification-menu,
.settings-menu {
  display: none;

  margin: 0 5px 8px;

  padding: 6px;

  border-radius: 14px;

  background: #f5f5f5;
}

.appearance-menu.open,
.language-menu.open,
.notification-menu.open,
.settings-menu.open {
  display: block;
}


/* =========================
   APPARENCE
========================= */

.theme-option {
  width: 100%;

  padding: 11px;

  border: none;

  border-radius: 10px;

  background: transparent;

  text-align: left;

  cursor: pointer;

  font-size: 14px;
}

.theme-option:hover {
  background: #e5e5e5;
}


/* =========================
   LANGUES
========================= */

.language-option {
  width: 100%;

  padding: 10px;

  border: none;

  border-radius: 10px;

  background: transparent;

  text-align: left;

  cursor: pointer;

  font-size: 14px;
}

.language-option:hover {
  background: #e5e5e5;
}


/* =========================
   RÉGLAGES
========================= */

.setting-row {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 10px;

  padding: 9px 5px;

  font-size: 13px;
}

.toggle {
  min-width: 42px;

  padding: 6px 8px;

  border: none;

  border-radius: 10px;

  cursor: pointer;

  font-size: 11px;

  font-weight: bold;
}

.toggle.active {
  background: #222;

  color: white;
}

.toggle:not(.active) {
  background: #ddd;

  color: #555;
}

.text-size-setting {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 10px;

  padding: 10px 5px;

  font-size: 13px;
}

.text-size-setting select {
  border: none;

  border-radius: 8px;

  padding: 6px;

  cursor: pointer;
}

.reset-button {
  width: 100%;

  margin-top: 8px;

  padding: 10px;

  border: none;

  border-radius: 10px;

  background: #eee;

  cursor: pointer;

  font-size: 13px;
}

.reset-button:hover {
  background: #ddd;
}


/* =========================
   TAILLE DU TEXTE
========================= */

body.text-small {
  font-size: 14px;
}

body.text-normal {
  font-size: 16px;
}

body.text-large {
  font-size: 19px;
}


/* =========================
   MODE SOMBRE
========================= */

body.dark-mode {
  background: #121212;

  color: white;
}

body.dark-mode .topbar {
  background: #121212;

  border-color: #2a2a2a;
}

body.dark-mode .sidebar {
  background: #181818;

  border-color: #2a2a2a;
}

body.dark-mode .profile {
  background: #2a2a2a;
}

body.dark-mode .menu-button {
  background: #1e1e1e;

  color: white;
}

body.dark-mode .profile-panel {
  background: #1e1e1e;

  color: white;
}

body.dark-mode .profile-option {
  color: white;
}

body.dark-mode .profile-option:hover {
  background: #2a2a2a;
}

body.dark-mode .appearance-menu,
body.dark-mode .language-menu,
body.dark-mode .notification-menu,
body.dark-mode .settings-menu {
  background: #292929;
}

body.dark-mode .theme-option,
body.dark-mode .language-option {
  color: white;
}

body.dark-mode .theme-option:hover,
body.dark-mode .language-option:hover {
  background: #383838;
}

body.dark-mode .input-box {
  background: #1e1e1e;

  border-color: #333;
}

body.dark-mode .input-box input {
  color: white;
}

body.dark-mode .input-box input::placeholder {
  color: #aaa;
}

body.dark-mode .ai-message {
  background: #3a3a3a;

  color: white;

  border-color: #4a4a4a;
}

body.dark-mode .conversation:hover {
  background: #292929;
}

body.dark-mode .reset-button {
  background: #383838;

  color: white;
}

body.dark-mode .reset-button:hover {
  background: #444;
}

body.dark-mode .new-chat {
  background: white;

  color: #111;
}


/* =========================
   IMAGE MODE SOMBRE
========================= */

body.dark-mode .image-button {
  color: white;
}

body.dark-mode .image-button:hover {
  background: #303030;
}

body.dark-mode .web-search-button {
  color: white;
}

body.dark-mode .web-search-button:hover {
  background: #303030;
}

body.dark-mode .web-search-button.active {
  background: white;

  color: #111;
}

body.dark-mode .image-preview-container {
  background: #1e1e1e;

  border-color: #333;
}


/* =========================
   SOURCES MODE SOMBRE
========================= */

body.dark-mode .web-sources {
  border-color: #555;
}

body.dark-mode .web-source-link {
  color: #ccc;
}


/* =========================
   MOBILE
========================= */

@media (max-width: 600px) {

  .topbar {
    padding-left: 75px;

    padding-right: 15px;
  }

  .chat {
    padding: 0 15px 15px;
  }

  .welcome {
    margin-top: 20px;
    margin-bottom: 25px;
  }

  .welcome h1 {
    font-size: 28px;
  }

  .welcome p {
    font-size: 16px;
  }

  .message {
    max-width: 85%;

    font-size: 16px;
  }

  .profile-panel {
    right: 10px;

    width: calc(100% - 20px);
  }

  .image-preview {
    max-width: 140px;

    max-height: 110px;
  }

  /* BARRE DE SAISIE MOBILE */
  .input-box {
    width: 100%;
    max-width: 100%;
    min-width: 0;

    padding: 7px 7px 7px 10px;

    gap: 4px;

    margin-left: auto;
    margin-right: auto;
  }

  .input-box input {
    flex: 1 1 auto;

    min-width: 0;

    width: auto;
  }

  .image-button,
  .web-search-button {
    width: 36px;
    height: 36px;

    min-width: 36px;

    flex-shrink: 0;

    font-size: 18px;
  }

  .send {
    width: 36px;
    height: 36px;

    min-width: 36px;

    max-width: 36px;

    flex-shrink: 0;

    padding: 0;

    font-size: 17px;

    display: flex;

    align-items: center;
    justify-content: center;
  }
}


/* =========================
   DISCUSSIONS
========================= */

.conversation-item {
  display: flex;

  align-items: center;

  gap: 4px;

  width: 100%;
}

.conversation-item .conversation {
  flex: 1;
}

.delete-conversation {
  width: 36px;
  height: 36px;

  border: none;

  border-radius: 10px;

  background: transparent;

  cursor: pointer;

  opacity: 0;

  transition:
    opacity 0.2s,
    background 0.2s;
}

.conversation-item:hover .delete-conversation {
  opacity: 1;
}

.delete-conversation:hover {
  background: #eeeeee;
}


/* =========================
   OPTIONS DES DISCUSSIONS
========================= */

.conversation-item {
  position: relative;

  display: flex;

  align-items: center;

  width: 100%;
}

.conversation-item .conversation {
  flex: 1;

  padding-right: 45px;
}


/* =========================
   3 POINTS
========================= */

.conversation-more {
  position: absolute;

  right: 5px;

  top: 50%;

  transform: translateY(-50%);

  width: 34px;
  height: 34px;

  border: none;

  border-radius: 10px;

  background: transparent;

  font-size: 20px;

  cursor: pointer;

  opacity: 0;

  transition:
    opacity 0.15s,
    background 0.15s;
}

.conversation-item:hover .conversation-more {
  opacity: 1;
}

.conversation-more:hover {
  background: #e8e8e8;
}


/* =========================
   MENU DISCUSSION
========================= */

.conversation-menu {
  position: absolute;

  right: 5px;

  top: calc(100% - 5px);

  width: 210px;

  padding: 6px;

  background: white;

  border: 1px solid #e5e5e5;

  border-radius: 14px;

  box-shadow: 0 8px 25px rgba(0,0,0,0.14);

  z-index: 1200;

  display: none;
}

.conversation-menu.open {
  display: block;
}


/* =========================
   OPTIONS
========================= */

.conversation-menu-option {
  width: 100%;

  padding: 10px 12px;

  border: none;

  border-radius: 9px;

  background: transparent;

  text-align: left;

  font-size: 14px;

  cursor: pointer;
}

.conversation-menu-option:hover {
  background: #f2f2f2;
}


/* =========================
   SUPPRESSION
========================= */

.conversation-menu-option.delete-option {
  color: #e53935;
}

.conversation-menu-option.delete-option:hover {
  background: #fff0f0;
}


/* =========================
   MODE SOMBRE DISCUSSIONS
========================= */

body.dark-mode .conversation-more {
  color: white;
}

body.dark-mode .conversation-more:hover {
  background: #303030;
}

body.dark-mode .conversation-menu {
  background: #1e1e1e;

  border-color: #333;
}

body.dark-mode .conversation-menu-option {
  color: white;
}

body.dark-mode .conversation-menu-option:hover {
  background: #303030;
}

body.dark-mode .conversation-menu-option.delete-option {
  color: #ff5c5c;
}

body.dark-mode .conversation-menu-option.delete-option:hover {
  background: #351d1d;
}

.conversation-item {
  position: relative;

  display: flex;

  width: 100%;
}

.conversation-item .conversation {
  flex: 1;

  padding-right: 40px;
}

.conversation-more {
  position: absolute;

  right: 5px;

  top: 50%;

  transform: translateY(-50%);

  width: 32px;
  height: 32px;

  border: none;

  border-radius: 10px;

  background: transparent;

  font-size: 20px;

  cursor: pointer;
}

.conversation-more:hover {
  background: #ededed;
}

body.dark-mode .conversation {
  color: white;
}


/* =========================================================
   PERSONNALISATION
   INTERFACE INTERNE — CONSERVÉE
========================================================= */

#customizationModal {
  position: fixed;
  inset: 0;

  display: none;

  align-items: center;
  justify-content: center;

  padding: 20px;

  background: rgba(0, 0, 0, 0.42);

  z-index: 3000;
}

#customizationModal.open {
  display: flex;
}

#customizationModal .customization-content {
  width: 100%;
  max-width: 720px;
  max-height: 88vh;

  overflow-y: auto;

  padding: 24px;

  background: #f5f5f7;
  color: #111;

  border-radius: 26px;

  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.20);
}


/* =========================
   TITRE
========================= */

#customizationModal h2 {
  margin: 0;

  font-size: 25px;

  font-weight: 700;
}

#customizationModal h3 {
  margin: 0 0 10px;

  font-size: 16px;
}

.customization-description {
  margin: 6px 0 20px;

  color: #777;

  font-size: 14px;
}


/* =========================
   SECTIONS
========================= */

.customization-section {
  margin-top: 14px;

  padding: 18px;

  background: #ededf0;

  border-radius: 21px;

  border: none;
}


/* =========================
   THÈMES
========================= */

.custom-theme-option {
  width: 100%;

  min-height: 52px;

  display: flex;

  align-items: center;

  gap: 12px;

  margin-top: 9px;

  padding: 14px 16px;

  border: none;

  border-radius: 16px;

  background: #f5f5f7;

  color: #111;

  text-align: left;

  font-size: 14px;

  cursor: pointer;

  box-shadow: none;

  transition:
    background 0.18s ease,
    transform 0.18s ease,
    box-shadow 0.18s ease;
}

.custom-theme-option:hover {
  background: #e3e3e6;

  transform: translateY(-1px);
}

.custom-theme-option.selected {
  background: #dedee2;

  box-shadow: inset 0 0 0 2px #111;
}


/* =========================
   COULEURS DES BULLES
========================= */

.custom-bubble-colors {
  display: grid;

  grid-template-columns: repeat(2, 1fr);

  gap: 10px;

  margin-top: 10px;
}

.custom-bubble-color {
  width: 100%;

  min-height: 48px;

  padding: 12px 15px;

  border: none;

  border-radius: 15px;

  cursor: pointer;

  font-size: 14px;

  font-weight: 600;

  text-align: left;

  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    filter 0.18s ease;
}

.custom-bubble-color:hover {
  transform: translateY(-1px);

  filter: brightness(0.97);
}

.custom-bubble-color.selected {
  box-shadow:
    inset 0 0 0 2px #111,
    0 3px 10px rgba(0, 0, 0, 0.08);
}


/* =========================
   OPTIONS PRO
========================= */

.custom-pro-option {
  margin-top: 10px;

  padding: 16px;

  background: #f5f5f7;

  border: none;

  border-radius: 17px;

  transition:
    background 0.18s ease,
    transform 0.18s ease;
}

.custom-pro-option:hover {
  background: #e7e7e9;

  transform: translateY(-1px);
}


/* =========================
   BADGE PRO
========================= */

.custom-pro-badge {
  display: inline-flex;

  align-items: center;

  margin-left: 7px;

  padding: 4px 8px;

  border-radius: 9px;

  background: #111;

  color: white;

  font-size: 10px;

  font-weight: 700;
}


/* =========================
   TEXTE PRO
========================= */

.custom-pro-option h4 {
  margin: 0 0 5px;

  font-size: 14px;
}

.custom-pro-option p {
  margin: 0 0 10px;

  color: #777;

  font-size: 12px;
}


/* =========================
   COULEURS PRO
========================= */

.customization-color {
  width: 100%;

  height: 46px;

  margin-top: 8px;

  padding: 4px;

  border: none;

  border-radius: 14px;

  background: #ededf0;

  cursor: pointer;
}


/* =========================
   ICÔNES IMAGE / INTERNET
========================= */

.customization-select {
  width: 100%;

  min-height: 46px;

  margin-top: 8px;

  padding: 11px 14px;

  border: none;

  border-radius: 14px;

  background: #ededf0;

  color: #111;

  font-size: 14px;

  outline: none;

  cursor: pointer;
}

.customization-select:focus {
  box-shadow: inset 0 0 0 2px #ccc;
}


/* =========================
   FOND D'ÉCRAN
========================= */

.customization-button {
  min-height: 46px;

  padding: 11px 16px;

  border: none;

  border-radius: 14px;

  background: #ededf0;

  color: #111;

  font-size: 14px;

  cursor: pointer;

  transition:
    background 0.18s ease,
    transform 0.18s ease;
}

.customization-button:hover {
  background: #dedee2;

  transform: translateY(-1px);
}

.customization-button.primary {
  background: #111;

  color: white;
}

.customization-button.primary:hover {
  background: #222;
}


/* =========================
   PIED PERSONNALISATION
========================= */

.customization-footer {
  display: flex;

  justify-content: flex-end;

  gap: 9px;

  margin-top: 18px;
}


/* =========================
   THÈMES
========================= */

body.tki-theme-halloween {
  --tki-user-bubble: #ff7518;
  --tki-ai-bubble: #eeeeee;
  --tki-accent: #ff7518;
}

body.tki-theme-halloween .logo {
  color: #ff7518;
}

body.tki-theme-halloween .topbar {
  border-bottom-color: #ff7518;
}

body.tki-theme-halloween .new-chat,
body.tki-theme-halloween .send {
  background: #ff7518;
}


/* =========================
   NOËL — BLEU GLACÉ
========================= */

body.tki-theme-christmas {
  --tki-user-bubble: #3B82F6;
  --tki-ai-bubble: #e8e8e8;
  --tki-accent: #3B82F6;
}

body.tki-theme-christmas .logo {
  color: #3B82F6;
}

body.tki-theme-christmas .topbar {
  border-bottom-color: #3B82F6;
}

body.tki-theme-christmas .new-chat,
body.tki-theme-christmas .send {
  background: #3B82F6;
}


/* =========================
   NOUVEL AN
========================= */

body.tki-theme-newyear {
  --tki-user-bubble: #9b59b6;
  --tki-ai-bubble: #eeeeee;
  --tki-accent: #9b59b6;
}

body.tki-theme-newyear .logo {
  color: #9b59b6;
}

body.tki-theme-newyear .topbar {
  border-bottom-color: #9b59b6;
}

body.tki-theme-newyear .new-chat,
body.tki-theme-newyear .send {
  background: #9b59b6;
}


/* =========================
   AÏD
========================= */

body.tki-theme-aid {
  --tki-user-bubble: #159957;
  --tki-ai-bubble: #e7e7e7;
  --tki-accent: #159957;
}

body.tki-theme-aid .logo {
  color: #159957;
}

body.tki-theme-aid .topbar {
  border-bottom-color: #159957;
}

body.tki-theme-aid .new-chat,
body.tki-theme-aid .send {
  background: #159957;
}


/* =========================
   FOND D'ÉCRAN PRO
========================= */

body.tki-custom-wallpaper {
  background-image: var(--tki-wallpaper);

  background-size: cover;

  background-position: center;

  background-repeat: no-repeat;

  background-attachment: fixed;
}


/* =========================
   MODE SOMBRE PERSONNALISATION
========================= */

body.dark-mode #customizationModal {
  background: rgba(0, 0, 0, 0.62);
}

body.dark-mode #customizationModal .customization-content {
  background: #181818;

  color: white;
}

body.dark-mode .customization-description {
  color: #aaa;
}

body.dark-mode .customization-section {
  background: #222;
}

body.dark-mode .custom-theme-option {
  background: #292929;

  color: white;
}

body.dark-mode .custom-theme-option:hover {
  background: #353535;
}

body.dark-mode .custom-theme-option.selected {
  background: #353535;

  box-shadow: inset 0 0 0 2px white;
}

body.dark-mode .custom-pro-option {
  background: #292929;
}

body.dark-mode .custom-pro-option:hover {
  background: #333;
}

body.dark-mode .custom-pro-option p {
  color: #aaa;
}

body.dark-mode .customization-color {
  background: #292929;
}

body.dark-mode .customization-select {
  background: #292929;

  color: white;
}

body.dark-mode .customization-select:focus {
  box-shadow: inset 0 0 0 2px #555;
}

body.dark-mode .customization-button {
  background: #292929;

  color: white;
}

body.dark-mode .customization-button:hover {
  background: #383838;
}

body.dark-mode .customization-button.primary {
  background: white;

  color: #111;
}

body.dark-mode .custom-bubble-color.selected {
  box-shadow:
    inset 0 0 0 2px white,
    0 3px 10px rgba(0, 0, 0, 0.15);
}


/* =========================
   MOBILE PERSONNALISATION
========================= */

@media (max-width: 600px) {

  #customizationModal {
    padding: 10px;
  }

  #customizationModal .customization-content {
    max-height: 94vh;

    padding: 18px;

    border-radius: 22px;
  }

  #customizationModal h2 {
    font-size: 21px;
  }

  .customization-section {
    padding: 14px;

    border-radius: 18px;
  }

  .custom-bubble-colors {
    grid-template-columns: 1fr;
  }

  .custom-theme-option,
  .custom-pro-option {
    border-radius: 15px;
  }

  .customization-footer {
    flex-direction: column;
  }

  .customization-button {
    width: 100%;
  }
}


/* =========================
   DÉCORATIONS DES THÈMES
========================= */


/* =========================
   HALLOWEEN
========================= */

.halloween-pumpkin {
  display: none;

  position: fixed;

  left: 09%;

  /* Positionnée au niveau des boutons image + recherche */
  bottom: 78px;

  transform: translateX(-50%);

  font-size: 38px;

  z-index: 1000;

  pointer-events: none;
  user-select: none;

  animation: pumpkinFloat 2.5s ease-in-out infinite;
}

body.tki-theme-halloween .halloween-pumpkin {
  display: block;
}

@keyframes pumpkinFloat {

  0%,
  100% {
    transform: translateY(0) rotate(-2deg);
  }

  50% {
    transform: translateY(-5px) rotate(2deg);
  }
}


/* =========================
   NOËL
========================= */

.christmas-snowman {
  display: none;

  position: fixed;

  left: 09%;
  bottom: 78px;

  transform: translateX(-50%);

  font-size: 38px;

  z-index: 1000;

  pointer-events: none;
  user-select: none;

  animation: christmasFloat 2.5s ease-in-out infinite;
}

body.tki-theme-christmas .christmas-snowman {
  display: block;
}

@keyframes christmasFloat {

  0%,
  100% {
    transform: translateY(0) rotate(-2deg);
  }

  50% {
    transform: translateY(-5px) rotate(2deg);
  }
}


/* =========================
   NOUVEL AN
========================= */

.newyear-decoration {
  display: none;

  position: fixed;

  left: 09%;
  bottom: 78px;

  transform: translateX(-50%);

  font-size: 38px;

  z-index: 1000;

  pointer-events: none;
  user-select: none;

  animation: newyearFloat 2.5s ease-in-out infinite;
}

body.tki-theme-newyear .newyear-decoration {
  display: block;
}

@keyframes newyearFloat {

  0%,
  100% {
    transform: translateY(0) rotate(-2deg);
  }

  50% {
    transform: translateY(-5px) rotate(2deg);
  }
}


/* =========================
   AÏD
========================= */

.aid-decoration {
  display: none;

  position: fixed;

  left: 09%;

  bottom: 78px;

  transform: translateX(-50%);

  font-size: 32px;

  z-index: 1000;

  pointer-events: none;
  user-select: none;

  animation: aidFloat 2.5s ease-in-out infinite;
}

body.tki-theme-aid .aid-decoration {
  display: block;
}

@keyframes aidFloat {

  0%,
  100% {
    transform: translateY(0) rotate(-2deg);
  }

  50% {
    transform: translateY(-5px) rotate(2deg);
  }
}


/* =========================
   FLOU DU FOND D'ÉCRAN
========================= */

.wallpaper-blur-control {
  margin-top: 14px;
}

.wallpaper-blur-control label {
  display: block;

  margin-bottom: 8px;

  font-size: 13px;

  font-weight: 600;
}

.wallpaper-blur-row {
  display: flex;

  align-items: center;

  gap: 10px;
}

.wallpaper-blur-row input[type="range"] {
  flex: 1;

  width: 100%;

  cursor: pointer;
}

.wallpaper-blur-row span {
  min-width: 42px;

  text-align: right;

  font-size: 13px;

  font-weight: 600;
}


/* =========================
   FOND FLOUTÉ
========================= */

body.tki-custom-wallpaper {
  position: relative;

  background-image: none;

  --tki-wallpaper-blur: 0px;
}

body.tki-custom-wallpaper::before {
  content: "";

  position: fixed;

  top: -25px;
  left: -25px;
  right: -25px;
  bottom: -25px;

  background-image: var(--tki-wallpaper);

  background-size: cover;

  background-position: center;

  background-repeat: no-repeat;

  filter: blur(var(--tki-wallpaper-blur));

  transform: scale(1.03);

  pointer-events: none;

  z-index: 0;
}

.app {
  position: relative;
}
.custom-theme-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.custom-theme-row .custom-theme-option {
  flex: 1;
}

.custom-theme-background {
  display: flex;
  align-items: center;
  gap: 8px;
}

.custom-theme-background > span {
  font-size: 13px;
  opacity: 0.75;
}

.theme-background-toggle {
  border: none;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.12);
  color: inherit;
}


/* =========================
   AMÉLIORATIONS TKI — FAVORIS ET PARAMÈTRES
========================= */
.sidebar {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
}

.sidebar.open {
  overflow: hidden;
}

.history {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 10px 0 12px;
  padding-right: 2px;
}

.conversation-group {
  display: block;
  margin-bottom: 10px;
}

.conversation-group:empty,
.conversation-group #favoriteConversationList:empty {
  display: block;
}

.sidebar-settings-button {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
  width: 100%;
  min-height: 48px;
  margin-top: auto;
  padding: 12px 14px;
  border: 1px solid #e5e5e5;
  border-radius: 14px;
  background: #f1f1f3;
  color: #222;
  text-align: left;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition: background .18s ease, border-color .18s ease;
}

.sidebar-settings-button:hover {
  background: #e7e7ea;
  border-color: #d5d5d9;
}

body.dark-mode .sidebar-settings-button {
  color: #f5f5f5;
  background: #252525;
  border-color: #383838;
}

body.dark-mode .sidebar-settings-button:hover {
  background: #303030;
}

/* Taille appliquée aux deux types de bulles, y compris sur mobile. */
body.text-small .message { font-size: 14px !important; }
body.text-normal .message { font-size: 17px !important; }
body.text-large .message { font-size: 21px !important; }

/* Désactivation réelle des transitions et animations quand le réglage est OFF. */
body.no-animations *,
body.no-animations *::before,
body.no-animations *::after {
  animation-duration: 0s !important;
  animation-delay: 0s !important;
  transition-duration: 0s !important;
  transition-delay: 0s !important;
  scroll-behavior: auto !important;
}

/* =========================
   PARAMÈTRES EN GRAND FORMAT
========================= */
.settings-modal {
  position: fixed;
  inset: 0;
  z-index: 4000;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(10, 12, 18, .62);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.settings-modal.open {
  display: flex;
}

.settings-modal-content {
  display: flex;
  flex-direction: column;
  width: min(980px, 100%);
  max-height: min(820px, 92vh);
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.18);
  border-radius: 24px;
  background: #f8f8fb;
  color: #171717;
  box-shadow: 0 28px 90px rgba(0,0,0,.28);
}

.settings-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  padding: 28px 30px 22px;
  border-bottom: 1px solid #e6e6eb;
}

.settings-modal-eyebrow {
  margin: 0 0 7px;
  color: #777;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .16em;
}

.settings-modal-header h2 {
  margin: 0;
  font-size: clamp(24px, 4vw, 32px);
}

.settings-modal-subtitle {
  margin: 8px 0 0;
  color: #666;
  font-size: 14px;
}

.settings-modal-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  border: 1px solid #e3e3e8;
  border-radius: 13px;
  background: #fff;
  color: inherit;
  font-size: 20px;
  cursor: pointer;
}

.settings-modal-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  overflow-y: auto;
  padding: 22px 30px;
}

.settings-card {
  min-width: 0;
  padding: 18px;
  border: 1px solid #e6e6eb;
  border-radius: 18px;
  background: #fff;
}

.settings-card-heading {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 15px;
}

.settings-card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  border-radius: 13px;
  background: #f0f0f5;
  font-size: 19px;
}

.settings-card h3 {
  margin: 2px 0 5px;
  font-size: 16px;
}

.settings-card-heading p {
  margin: 0;
  color: #777;
  font-size: 12px;
  line-height: 1.5;
}

.settings-field-label {
  display: block;
  margin-bottom: 7px;
  color: #555;
  font-size: 12px;
  font-weight: 700;
}

.settings-select {
  width: 100%;
  min-height: 42px;
  padding: 9px 11px;
  border: 1px solid #dddde5;
  border-radius: 11px;
  background: #fff;
  color: #222;
  font: inherit;
  font-size: 14px;
}

.settings-card .setting-row {
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f2;
  font-size: 13px;
}

.settings-card .setting-row:last-of-type {
  border-bottom: 0;
}

.settings-card .text-size-setting {
  padding: 13px 0 0;
  font-size: 13px;
}

.settings-card .text-size-setting .settings-select {
  width: auto;
  min-width: 105px;
}

.settings-help {
  margin: 10px 0 0;
  color: #777;
  font-size: 11px;
  line-height: 1.5;
}

.settings-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 16px 30px 24px;
  border-top: 1px solid #e6e6eb;
}

.settings-modal-footer p {
  margin: 0;
  color: #777;
  font-size: 12px;
  line-height: 1.5;
}

.settings-modal-footer .reset-button {
  width: auto;
  flex: 0 0 auto;
  margin: 0;
  padding: 10px 13px;
}

body.dark-mode .settings-modal-content {
  background: #17181d;
  color: #f5f5f5;
  border-color: #35363c;
}

body.dark-mode .settings-modal-header,
body.dark-mode .settings-modal-footer {
  border-color: #33343a;
}

body.dark-mode .settings-modal-subtitle,
body.dark-mode .settings-card-heading p,
body.dark-mode .settings-field-label,
body.dark-mode .settings-help,
body.dark-mode .settings-modal-footer p {
  color: #aaa;
}

body.dark-mode .settings-card {
  background: #202126;
  border-color: #34353b;
}

body.dark-mode .settings-card-icon {
  background: #2d2e35;
}

body.dark-mode .settings-card .setting-row {
  border-color: #34353b;
}

body.dark-mode .settings-select,
body.dark-mode .settings-modal-close {
  background: #292a30;
  color: #f5f5f5;
  border-color: #414249;
}

body.dark-mode .settings-modal-eyebrow {
  color: #aaa;
}

/* =========================
   FONDS DES THÈMES SAISONNIERS
   Ajoute les images dans ./assets/themes/ en utilisant ces noms.
   Le dégradé reste visible en attendant que le fichier image existe.
========================= */
body.tki-theme-background-halloween:not(.tki-custom-wallpaper) {
  --tki-theme-wallpaper: url("./assets/themes/halloween.jpg");
}
body.tki-theme-background-christmas:not(.tki-custom-wallpaper) {
  --tki-theme-wallpaper: url("./assets/themes/christmas.jpg");
}
body.tki-theme-background-newyear:not(.tki-custom-wallpaper) {
  --tki-theme-wallpaper: url("./assets/themes/newyear.jpg");
}
body.tki-theme-background-aid:not(.tki-custom-wallpaper) {
  --tki-theme-wallpaper: url("./assets/themes/aid.jpg");
}

body.tki-theme-background-halloween:not(.tki-custom-wallpaper),
body.tki-theme-background-christmas:not(.tki-custom-wallpaper),
body.tki-theme-background-newyear:not(.tki-custom-wallpaper),
body.tki-theme-background-aid:not(.tki-custom-wallpaper) {
  position: relative;
}

body.tki-theme-background-halloween:not(.tki-custom-wallpaper)::before,
body.tki-theme-background-christmas:not(.tki-custom-wallpaper)::before,
body.tki-theme-background-newyear:not(.tki-custom-wallpaper)::before,
body.tki-theme-background-aid:not(.tki-custom-wallpaper)::before {
  content: "";
  position: fixed;
  inset: -24px;
  pointer-events: none;
  z-index: 0;
  background-image:
    linear-gradient(rgba(10, 12, 18, .36), rgba(10, 12, 18, .48)),
    var(--tki-theme-wallpaper);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

body.tki-theme-background-halloween:not(.tki-custom-wallpaper) .app,
body.tki-theme-background-christmas:not(.tki-custom-wallpaper) .app,
body.tki-theme-background-newyear:not(.tki-custom-wallpaper) .app,
body.tki-theme-background-aid:not(.tki-custom-wallpaper) .app {
  position: relative;
  z-index: 1;
}

body.tki-theme-background-halloween:not(.tki-custom-wallpaper) .topbar,
body.tki-theme-background-christmas:not(.tki-custom-wallpaper) .topbar,
body.tki-theme-background-newyear:not(.tki-custom-wallpaper) .topbar,
body.tki-theme-background-aid:not(.tki-custom-wallpaper) .topbar {
  background: rgba(255,255,255,.88);
  backdrop-filter: blur(10px);
}

body.dark-mode.tki-theme-background-halloween:not(.tki-custom-wallpaper) .topbar,
body.dark-mode.tki-theme-background-christmas:not(.tki-custom-wallpaper) .topbar,
body.dark-mode.tki-theme-background-newyear:not(.tki-custom-wallpaper) .topbar,
body.dark-mode.tki-theme-background-aid:not(.tki-custom-wallpaper) .topbar {
  background: rgba(18,18,18,.88);
}

@media (max-width: 640px) {
  .settings-modal {
    padding: 10px;
    align-items: stretch;
  }
  .settings-modal-content {
    width: 100%;
    max-height: calc(100vh - 20px);
    border-radius: 18px;
  }
  .settings-modal-header {
    padding: 20px 18px 15px;
  }
  .settings-modal-grid {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 14px 16px;
  }
  .settings-modal-footer {
    align-items: flex-start;
    flex-direction: column;
    padding: 14px 16px 18px;
  }
  .settings-modal-footer .reset-button {
    width: 100%;
  }
}
