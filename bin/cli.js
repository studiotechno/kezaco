#!/usr/bin/env node

const install = require('../lib/install');
const uninstall = require('../lib/uninstall');
const status = require('../lib/status');
const level = require('../lib/level');
const {
  SUPPORTED_LANGUAGES,
  DEFAULT_LANGUAGE,
  SUPPORTED_LEVELS,
  DEFAULT_LEVEL,
  MESSAGES,
  HELP_TEXT
} = require('../lib/constants');

/**
 * Parses command line arguments
 * @returns {{ command: string|null, commandArg: string|null, lang: string|null, level: string|null, help: boolean }}
 */
function parseArgs() {
  const args = process.argv.slice(2);
  let command = null;
  let commandArg = null;  // For commands like "level beginner"
  let lang = null;
  let level = null;
  let help = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--help' || arg === '-h') {
      help = true;
    } else if (arg === '--lang' || arg === '-l') {
      // Next argument should be the language
      if (i + 1 < args.length) {
        lang = args[i + 1];
        i++; // Skip next iteration
      }
    } else if (arg.startsWith('--lang=')) {
      lang = arg.split('=')[1];
    } else if (arg === '--level' || arg === '-L') {
      // Next argument should be the level
      if (i + 1 < args.length) {
        level = args[i + 1];
        i++; // Skip next iteration
      }
    } else if (arg.startsWith('--level=')) {
      level = arg.split('=')[1];
    } else if (!arg.startsWith('-')) {
      // First non-flag is the command, second is the command argument
      if (command === null) {
        command = arg;
      } else if (commandArg === null) {
        commandArg = arg;
      }
    }
  }

  return { command, commandArg, lang, level, help };
}

/**
 * Main CLI entry point
 */
function main() {
  const { command, commandArg, lang, level: levelOption, help } = parseArgs();

  // Show help
  if (help || !command) {
    console.log(HELP_TEXT);
    process.exit(0);
  }

  // Validate language if provided
  const selectedLang = lang || DEFAULT_LANGUAGE;
  if (lang && !SUPPORTED_LANGUAGES.includes(lang)) {
    console.error(MESSAGES[DEFAULT_LANGUAGE].invalidLang);
    process.exit(1);
  }

  // Validate level if provided (for install command)
  const selectedLevel = levelOption || DEFAULT_LEVEL;
  if (levelOption && !SUPPORTED_LEVELS.includes(levelOption)) {
    console.error(MESSAGES[selectedLang].invalidLevel);
    process.exit(1);
  }

  // Execute command
  switch (command.toLowerCase()) {
    case 'install':
      install(selectedLang, selectedLevel);
      break;

    case 'uninstall':
      uninstall();
      break;

    case 'status':
      status();
      break;

    case 'level':
      // Level command: kezaco level <beginner|normal|minimal|tech>
      if (!commandArg) {
        console.error(MESSAGES[DEFAULT_LANGUAGE].missingLevelArg);
        process.exit(1);
      }
      if (!SUPPORTED_LEVELS.includes(commandArg)) {
        console.error(MESSAGES[DEFAULT_LANGUAGE].invalidLevel);
        process.exit(1);
      }
      level(commandArg);
      break;

    default:
      console.error(MESSAGES[DEFAULT_LANGUAGE].unknownCommand);
      console.log(HELP_TEXT);
      process.exit(1);
  }
}

main();
