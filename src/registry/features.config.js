const path = require('path');

const FEATURES_DIR = path.resolve(__dirname, '../features');

/**
 * Central feature registry for static mounting and future API router registration.
 */
const FEATURES = [
  { key: 'sign-bridge', enabled: true, dir: path.join(FEATURES_DIR, 'sign-bridge') },
  { key: 'dashboard', enabled: true, dir: path.join(FEATURES_DIR, 'dashboard') },
  { key: 'dyslexia-aide', enabled: true, dir: path.join(FEATURES_DIR, 'dyslexia-aide') },
  { key: 'scribe', enabled: true, dir: path.join(FEATURES_DIR, 'scribe') },
  { key: 'auth', enabled: true, dir: path.join(FEATURES_DIR, 'auth') },
  { key: 'adhd-focus-buddy', enabled: true, dir: path.join(FEATURES_DIR, 'adhd-focus-buddy') },
  { key: 'career-galaxy', enabled: true, dir: path.join(FEATURES_DIR, 'career-galaxy') },
  { key: 'progress-dashboard', enabled: true, dir: path.join(FEATURES_DIR, 'progress-dashboard') },
  { key: 'posture-guard', enabled: true, dir: path.join(FEATURES_DIR, 'posture-guard') },
  { key: 'settings', enabled: true, dir: path.join(FEATURES_DIR, 'settings') },
];

module.exports = { FEATURES };
