const fs = require('fs');
const {
  CLAUDE_MD_PATH,
  MARKER_START,
  MARKER_END,
  MESSAGES,
  DEFAULT_LANGUAGE
} = require('./constants');
const status = require('./status');

/**
 * Escapes special regex characters in a string
 * @param {string} str - String to escape
 * @returns {string} Escaped string
 */
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Removes kezaco instructions from CLAUDE.md
 */
function uninstall() {
  // Get current status to determine language for messages
  const currentStatus = status.getStatus();
  const lang = currentStatus.lang || DEFAULT_LANGUAGE;
  const messages = MESSAGES[lang];

  try {
    // Check if file exists
    if (!fs.existsSync(CLAUDE_MD_PATH)) {
      console.log(messages.notInstalled);
      return;
    }

    let content = fs.readFileSync(CLAUDE_MD_PATH, 'utf8');

    // Check if kezaco is installed
    if (!content.includes(MARKER_START) || !content.includes(MARKER_END)) {
      console.log(messages.notInstalled);
      return;
    }

    // Remove the kezaco block
    const regex = new RegExp(
      `\\n?${escapeRegex(MARKER_START)}[\\s\\S]*?${escapeRegex(MARKER_END)}\\n?`,
      'g'
    );
    content = content.replace(regex, '');

    // Trim extra whitespace
    content = content.trim();

    // If file is now empty, delete it
    if (content.length === 0) {
      fs.unlinkSync(CLAUDE_MD_PATH);
    } else {
      // Add final newline and write back
      fs.writeFileSync(CLAUDE_MD_PATH, content + '\n', 'utf8');
    }

    console.log(messages.uninstallSuccess);

  } catch (error) {
    if (error.code === 'EACCES' || error.code === 'EPERM') {
      console.error(messages.errorPermission);
    } else {
      console.error(messages.errorGeneric, error.message);
    }
    process.exit(1);
  }
}

module.exports = uninstall;
