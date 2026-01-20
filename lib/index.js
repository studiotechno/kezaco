/**
 * kezaco - Make Claude Code speak plain language
 *
 * Programmatic API for kezaco functionality.
 * Most users will use the CLI: npx kezaco install
 */

const install = require('./install');
const uninstall = require('./uninstall');
const status = require('./status');
const level = require('./level');
const { parseConfig, isInstalled, detectVersion } = require('./parser');
const { buildKezacoBlock } = require('./builder');
const constants = require('./constants');

module.exports = {
  // Main commands
  install,
  uninstall,
  status,
  level,

  // Utilities
  parseConfig,
  isInstalled,
  detectVersion,
  buildKezacoBlock,

  // Constants
  constants
};
