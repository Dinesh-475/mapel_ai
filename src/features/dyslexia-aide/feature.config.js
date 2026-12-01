"use strict";

module.exports = {
  "id": "dyslexia-aide",
  "name": "Dyslexia Mode",
  "icon": "ph ph-book-open-text",
  "enabled": true,
  "order": 110,
  "routes": [
    {
      "path": "/features/dyslexia-aide/home/",
      "page": "home/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/home/index.html",
        "/dyslexia-dashboard.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/reading-assistant/",
      "page": "reading-assistant/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/reading-assistant/index.html",
        "/reading-assistant.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/visual-story/",
      "page": "visual-story/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/visual-story/index.html",
        "/visual-story.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/mind-mapping/",
      "page": "mind-mapping/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/mind-mapping/index.html",
        "/mind-mapping.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/phonics-learning/",
      "page": "phonics-learning/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/phonics-learning/index.html",
        "/phonics-learning.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/audio-learning/",
      "page": "audio-learning/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/audio-learning/index.html",
        "/audiobooks.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/games/",
      "page": "games/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/games/index.html",
        "/games.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/text-to-speech/",
      "page": "text-to-speech/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/text-to-speech/index.html",
        "/text-to-speech.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/writing-helper/",
      "page": "writing-helper/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/writing-helper/index.html",
        "/writing-helper.html"
      ]
    },
    {
      "path": "/features/dyslexia-aide/settings/",
      "page": "settings/index.html",
      "legacyPaths": [
        "/features/dyslexia-aide/settings/index.html",
        "/settings.html"
      ]
    },
    {
      "path": "/neurolens.html",
      "page": "pages/neurolens.html",
      "legacyPaths": [
        "/neurolens"
      ]
    }
  ],
  "navItem": null,
  "topBarToggle": {
    "id": "dyslexiaModeLink",
    "label": "Dyslexia Mode",
    "path": "/features/dyslexia-aide/home/",
    "icon": "ph ph-book-open-text"
  },
  "apiPrefix": "/youtube",
  "apiRouter": "./api/routes.js",
  "dbMigrations": "./db/migrations",
  "requiredEnv": [
    "YOUTUBE_API_KEY"
  ],
  "dependencies": [],
  "staticMounts": [
    {
      "urlPath": "/features/dyslexia-aide",
      "localDir": "."
    },
    {
      "urlPath": "/games",
      "localDir": "games-worlds"
    },
    {
      "urlPath": "/script.js",
      "localDir": "shared/script.js"
    }
  ]
};
