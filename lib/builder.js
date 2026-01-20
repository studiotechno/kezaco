const {
  MARKER_START,
  MARKER_END
} = require('./constants');

/**
 * Builds the complete kezaco block with markers and template content
 * @param {Object} config - Configuration object with {lang, level}
 * @param {string} config.lang - Language code ('fr' or 'en')
 * @param {string} config.level - Verbosity level ('beginner', 'normal', 'minimal', 'tech')
 * @returns {string} The complete kezaco block to inject
 */
function buildKezacoBlock(config) {
  const { lang, level } = config;

  // Load the appropriate template
  const template = require(`./templates/${lang}/${level}.js`);

  // Build the complete block with markers in defined order
  // Order: start → lang → level → template → end
  const block = [
    MARKER_START,
    `<!-- lang:${lang} -->`,
    `<!-- level:${level} -->`,
    template,
    MARKER_END
  ].join('\n');

  return block;
}

module.exports = {
  buildKezacoBlock
};
