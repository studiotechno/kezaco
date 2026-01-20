# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.1.html).

## [1.1.0] - 2026-01-20

### Added

#### Verbosity Levels 🎚️
- **4 explanation levels**: `beginner`, `normal`, `minimal`, `tech`
- `beginner`: Detailed explanations with everyday analogies, full glossary, and best practice tips
- `normal`: Simple explanations with "Why?" mode (default)
- `minimal`: Ultra-concise format - emoji + 5 words maximum
- `tech`: Technical language for developers with optional rationale

#### Risk Indicators 🚦
- Visual risk indicators on every action: 🟢 (safe), 🟡 (caution), 🔴 (danger)
- Clear classification guidelines in templates
- Documentation in README

#### Learning Mode 📚
- **"Why?" mode**: Strategic reasoning for each action
- **"Best practice"** tips (beginner level)
- **Interactive glossary**: Technical terms defined inline
  - Full glossary in beginner (13 terms)
  - Simplified glossary in normal (3 terms)

#### New Commands
- `kezaco level <level>`: Change verbosity without reinstalling
- Enhanced `kezaco status`: Shows language and level

#### New Installation Options
- `--level, -L <level>`: Set verbosity at installation
- All options combinable: `--lang en --level tech`

#### English Templates
- Complete English translations for all 4 verbosity levels
- Equivalent structure and features to French templates

### Changed

#### Architecture
- **Modular design**: New `lib/parser.js` for configuration extraction
- **Centralized building**: New `lib/builder.js` for block construction
- **Extended marker system**: `<!-- lang:xx -->` + `<!-- level:xx -->`
- **Template hierarchy**: `lib/templates/{lang}/{level}.js`

#### CLI
- Updated help text with all new options and commands
- Better error messages (localized in French and English)
- Short flags support (`-l`, `-L`)

#### Documentation
- Complete README rewrite with:
  - Badges and visual improvements
  - Detailed feature documentation
  - Examples for each verbosity level
  - FAQ section
  - Testing guide

### Migration

- **v1 → v2 is automatic**: Existing language setting preserved
- New features added with defaults: `level: normal`
- No action required from users

---

## [1.0.0] - 2025-xx-xx

### Added
- Initial release
- French and English support
- Basic explanations for Claude Code actions
- `kezaco install`, `kezaco uninstall`, `kezaco status` commands
