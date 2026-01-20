const fs = require('fs');
const {
  CLAUDE_DIR,
  CLAUDE_MD_PATH,
  MARKER_START,
  MARKER_END,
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
 * Installs or updates kezaco instructions in CLAUDE.md
 * Supports v1 → v2 migration and preserves existing config when not overridden
 * @param {string} lang - Language code ('fr' or 'en')
 * @param {string} level - Verbosity level ('beginner', 'normal', 'minimal', 'tech')
 */
function install(lang, level) {
  const messages = MESSAGES[lang];

  try {
    // Create ~/.claude directory if it doesn't exist
    if (!fs.existsSync(CLAUDE_DIR)) {
      fs.mkdirSync(CLAUDE_DIR, { recursive: true });
    }

    let content = '';
    let existingConfig = null;

    // Read existing file if it exists
    if (fs.existsSync(CLAUDE_MD_PATH)) {
      content = fs.readFileSync(CLAUDE_MD_PATH, 'utf8');

      // If kezaco is already installed, get existing config
      if (isInstalled(content)) {
        existingConfig = parseConfig(content);
      }
    }

    // Determine final config
    const finalConfig = {
      lang: lang,
      level: level
    };

    // Check if already installed with same config
    if (existingConfig &&
        existingConfig.lang === finalConfig.lang &&
        existingConfig.level === finalConfig.level) {
      console.log(messages.alreadyInstalled);
      return;
    }

    // Build the new kezaco block
    const kezacoBlock = buildKezacoBlock(finalConfig);

    // If kezaco is already installed, replace the block
    if (isInstalled(content)) {
      const regex = new RegExp(
        `${escapeRegex(MARKER_START)}[\\s\\S]*?${escapeRegex(MARKER_END)}`,
        'g'
      );
      content = content.replace(regex, kezacoBlock);
      fs.writeFileSync(CLAUDE_MD_PATH, content, 'utf8');

      // Show appropriate message based on what changed
      if (existingConfig) {
        console.log(messages.configUpdated);
        console.log(`  📝 ${lang === 'fr' ? 'Langue' : 'Language'}: ${finalConfig.lang}`);
        console.log(`  📊 ${lang === 'fr' ? 'Niveau' : 'Level'}: ${finalConfig.level}`);
      }
      return;
    }

    // Fresh install - append to file
    if (content.length > 0 && !content.endsWith('\n')) {
      content += '\n';
    }
    if (content.length > 0) {
      content += '\n';
    }
    content += kezacoBlock + '\n';

    fs.writeFileSync(CLAUDE_MD_PATH, content, 'utf8');
    console.log(messages.installSuccess);
    console.log(`  📝 ${lang === 'fr' ? 'Langue' : 'Language'}: ${finalConfig.lang}`);
    console.log(`  📊 ${lang === 'fr' ? 'Niveau' : 'Level'}: ${finalConfig.level}`);

  } catch (error) {
    if (error.code === 'EACCES' || error.code === 'EPERM') {
      console.error(messages.errorPermission);
    } else {
      console.error(messages.errorGeneric, error.message);
    }
    process.exit(1);
  }
}

module.exports = install;
