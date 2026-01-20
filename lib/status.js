const fs = require('fs');
const {
  CLAUDE_MD_PATH,
  MESSAGES,
  DEFAULT_LANGUAGE
} = require('./constants');
const { parseConfig, isInstalled } = require('./parser');

/**
 * Gets the current kezaco status and configuration
 * @returns {{ installed: boolean, lang: string|null, level: string|null }}
 */
function getStatus() {
  try {
    if (!fs.existsSync(CLAUDE_MD_PATH)) {
      return { installed: false, lang: null, level: null };
    }

    const content = fs.readFileSync(CLAUDE_MD_PATH, 'utf8');

    // Check if kezaco is installed
    if (!isInstalled(content)) {
      return { installed: false, lang: null, level: null };
    }

    // Parse full configuration (handles v1 and v2)
    const config = parseConfig(content);

    return {
      installed: true,
      lang: config.lang,
      level: config.level
    };

  } catch (error) {
    return { installed: false, lang: null, level: null };
  }
}

/**
 * Displays the current kezaco status with full configuration
 */
function showStatus() {
  const { installed, lang, level } = getStatus();

  if (installed) {
    const messages = MESSAGES[lang] || MESSAGES[DEFAULT_LANGUAGE];

    // Localized labels
    const labels = lang === 'fr'
      ? { language: 'Langue', level: 'Niveau' }
      : { language: 'Language', level: 'Level' };

    console.log(messages.statusActive);
    console.log(`  📝 ${labels.language}: ${lang}`);
    console.log(`  📊 ${labels.level}: ${level}`);
  } else {
    // Show message in both languages when not installed
    console.log(MESSAGES.fr.statusInactive + ' / ' + MESSAGES.en.statusInactive);
  }
}

// Export both functions
module.exports = showStatus;
module.exports.getStatus = getStatus;
