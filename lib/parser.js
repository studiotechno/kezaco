const {
  MARKER_START,
  MARKER_END,
  DEFAULT_LANGUAGE,
  DEFAULT_LEVEL
} = require('./constants');

/**
 * Parses kezaco configuration from CLAUDE.md content
 * Extracts lang and level from markers
 * Supports both v1 (lang only) and v2 (lang + level) formats
 * @param {string} content - File content to parse
 * @returns {Object} Configuration object with {lang, level}
 */
function parseConfig(content) {
  const config = {
    lang: DEFAULT_LANGUAGE,
    level: DEFAULT_LEVEL
  };

  // Extract language from marker
  const langMatch = content.match(/<!-- lang:(\w+) -->/);
  if (langMatch) {
    config.lang = langMatch[1];
  }

  // Extract level from marker (v2 only)
  const levelMatch = content.match(/<!-- level:(\w+) -->/);
  if (levelMatch) {
    config.level = levelMatch[1];
  }

  return config;
}

/**
 * Checks if kezaco is installed in the content
 * @param {string} content - File content to check
 * @returns {boolean} True if kezaco markers are present
 */
function isInstalled(content) {
  return content.includes(MARKER_START) && content.includes(MARKER_END);
}

/**
 * Detects the version of kezaco installed
 * @param {string} content - File content to check
 * @returns {string|null} 'v1', 'v2', or null if not installed
 */
function detectVersion(content) {
  if (!isInstalled(content)) {
    return null;
  }
  // v2 has level marker, v1 does not
  if (content.includes('<!-- level:')) {
    return 'v2';
  }
  return 'v1';
}

module.exports = {
  parseConfig,
  isInstalled,
  detectVersion
};
