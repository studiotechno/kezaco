const fs = require('fs');
const {
  CLAUDE_MD_PATH,
  MARKER_START,
  MARKER_END,
  DEFAULT_LANGUAGE,
  MESSAGES
} = require('./constants');
const { parseConfig, isInstalled } = require('./parser');
const { buildKezacoBlock } = require('./builder');

/**
 * Escapes special regex characters in a string
 * @param {string} str - String to escape
 * @returns {string} Escaped string
 */
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Changes the verbosity level without full reinstall
 * Preserves existing lang setting
 * @param {string} newLevel - The new level to set ('beginner', 'normal', 'minimal', 'tech')
 */
function level(newLevel) {
  // Default to French for error messages if not installed
  let lang = DEFAULT_LANGUAGE;

  try {
    // Check if file exists
    if (!fs.existsSync(CLAUDE_MD_PATH)) {
      console.log(MESSAGES[lang].notInstalled);
      return;
    }

    // Read file content
    const content = fs.readFileSync(CLAUDE_MD_PATH, 'utf8');

    // Check if kezaco is installed
    if (!isInstalled(content)) {
      console.log(MESSAGES[lang].notInstalled);
      return;
    }

    // Parse current config
    const currentConfig = parseConfig(content);
    lang = currentConfig.lang; // Use installed language for messages
    const messages = MESSAGES[lang];

    // Check if level is already the same
    if (currentConfig.level === newLevel) {
      console.log(`${messages.sameLevel} ${newLevel}`);
      return;
    }

    // Build new config with updated level
    const newConfig = {
      lang: currentConfig.lang,
      level: newLevel
    };

    // Build the new kezaco block
    const kezacoBlock = buildKezacoBlock(newConfig);

    // Replace the block
    const regex = new RegExp(
      `${escapeRegex(MARKER_START)}[\\s\\S]*?${escapeRegex(MARKER_END)}`,
      'g'
    );
    const newContent = content.replace(regex, kezacoBlock);

    // Write the file
    fs.writeFileSync(CLAUDE_MD_PATH, newContent, 'utf8');

    // Show confirmation
    console.log(`${messages.levelChanged} ${newLevel} !`);

  } catch (error) {
    const messages = MESSAGES[lang];
    if (error.code === 'EACCES' || error.code === 'EPERM') {
      console.error(messages.errorPermission);
    } else {
      console.error(messages.errorGeneric, error.message);
    }
    process.exit(1);
  }
}

module.exports = level;
