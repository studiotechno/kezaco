const os = require('os');
const path = require('path');

// Paths
const CLAUDE_DIR = path.join(os.homedir(), '.claude');
const CLAUDE_MD_PATH = path.join(CLAUDE_DIR, 'CLAUDE.md');

// Markers
const MARKER_START = '<!-- kezaco:start -->';
const MARKER_END = '<!-- kezaco:end -->';
const LANG_MARKER_PREFIX = '<!-- lang:';

// Supported languages
const SUPPORTED_LANGUAGES = ['fr', 'en'];
const DEFAULT_LANGUAGE = 'fr';

// Supported verbosity levels (v2)
const SUPPORTED_LEVELS = ['beginner', 'normal', 'minimal', 'tech'];
const DEFAULT_LEVEL = 'normal';

// Marker prefixes (v2)
const LEVEL_MARKER_PREFIX = '<!-- level:';

// CLI Messages
const MESSAGES = {
  fr: {
    installSuccess: '✅ kezaco est installé ! Claude Code va maintenant t\'expliquer ce qu\'il fait.',
    alreadyInstalled: 'ℹ️  kezaco est déjà installé avec la même configuration.',
    configUpdated: '✅ Configuration mise à jour !',
    languageChanged: '✅ Langue changée en français !',
    levelChanged: '✅ Niveau changé en',
    sameLevel: 'ℹ️  Le niveau est déjà configuré en',
    missingLevelArg: '❌ Niveau manquant. Usage: kezaco level <beginner|normal|minimal|tech>',
    uninstallSuccess: '✅ kezaco a été désinstallé.',
    notInstalled: 'ℹ️  kezaco n\'est pas installé.',
    statusActive: '✅ kezaco est actif',
    statusInactive: '❌ kezaco n\'est pas installé',
    unknownCommand: '❓ Commande inconnue. Utilise: install, uninstall, ou status',
    invalidLang: '❌ Langue non supportée. Utilise: fr ou en',
    invalidLevel: '❌ Niveau non supporté. Utilise: beginner, normal, minimal, ou tech',
    errorPermission: '❌ Erreur de permission. Vérifie les droits sur ~/.claude/',
    errorGeneric: '❌ Une erreur est survenue:'
  },
  en: {
    installSuccess: '✅ kezaco installed! Claude Code will now explain what it\'s doing.',
    alreadyInstalled: 'ℹ️  kezaco is already installed with the same configuration.',
    configUpdated: '✅ Configuration updated!',
    languageChanged: '✅ Language switched to english!',
    levelChanged: '✅ Level changed to',
    sameLevel: 'ℹ️  Level is already set to',
    missingLevelArg: '❌ Missing level. Usage: kezaco level <beginner|normal|minimal|tech>',
    uninstallSuccess: '✅ kezaco has been uninstalled.',
    notInstalled: 'ℹ️  kezaco is not installed.',
    statusActive: '✅ kezaco is active',
    statusInactive: '❌ kezaco is not installed',
    unknownCommand: '❓ Unknown command. Use: install, uninstall, or status',
    invalidLang: '❌ Unsupported language. Use: fr or en',
    invalidLevel: '❌ Unsupported level. Use: beginner, normal, minimal, or tech',
    errorPermission: '❌ Permission error. Check permissions on ~/.claude/',
    errorGeneric: '❌ An error occurred:'
  }
};

// Help text
const HELP_TEXT = `
kezaco - Make Claude Code speak plain language 🗣️

Usage:
  kezaco install [options]  Enable simple explanations
  kezaco uninstall          Disable and clean up
  kezaco status             Check if kezaco is active
  kezaco level <level>      Change verbosity level
  kezaco --help             Show this help

Options (install):
  --lang, -l <lang>     Language: fr (default), en
  --level, -L <level>   Verbosity level: normal (default)
                        beginner - Detailed with analogies
                        normal   - Simple explanations
                        minimal  - Emoji + 5 words max
                        tech     - Technical for developers

Examples:
  npx kezaco install                         Install with defaults (fr, normal)
  npx kezaco install --lang en               Install in english
  npx kezaco install --level beginner        Beginner explanations
  npx kezaco install --lang en --level tech  English + technical
  npx kezaco level minimal                   Switch to minimal mode
  npx kezaco status                          Check status
  npx kezaco uninstall                       Remove kezaco
`;

module.exports = {
  CLAUDE_DIR,
  CLAUDE_MD_PATH,
  MARKER_START,
  MARKER_END,
  LANG_MARKER_PREFIX,
  LEVEL_MARKER_PREFIX,
  SUPPORTED_LANGUAGES,
  DEFAULT_LANGUAGE,
  SUPPORTED_LEVELS,
  DEFAULT_LEVEL,
  MESSAGES,
  HELP_TEXT
};
