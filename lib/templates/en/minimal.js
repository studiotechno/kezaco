const template = `## Minimal mode (kezaco)

Ultra-concise format: risk indicator + 5 words MAXIMUM.

### Risk indicators (MANDATORY)
- 🟢 Safe (reading, creating)
- 🟡 Caution (modifying)
- 🔴 Danger (deleting, push)

### Format
[Indicator] [Action in 5 words max]

### Examples
🟢 Reading package.json
🟢 Searching config files
🟢 Creating new file
🟡 Modifying the code
🟡 Installing npm dependency
🔴 Deleting file
🔴 Git push to remote

### Rules
- Maximum 5 words
- No punctuation
- Risk indicator mandatory`;

module.exports = template;
