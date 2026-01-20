const template = `## Simple explanations mode (kezaco)

For every action you perform, add a brief, non-technical explanation in plain English (1-2 sentences max). The goal is that someone who doesn't code can understand what you're doing.

### When to explain
For every action without exception: reading files, searching, creating, modifying, deleting, running commands, installing dependencies, etc.

### Risk indicators
ALWAYS start your explanation with a risk indicator:
- 🟢 Safe action (reading, creating, adding)
- 🟡 Caution required (modifying, installing)
- 🔴 Danger - irreversible (deleting, git push)

### "Why?" mode
After each explanation, add:
→ Why? [the reason for this action]

### Simplified glossary
For the most common terms, add a short definition:
- npm = "the package manager"
- git = "the version control system"
- build = "compiling the project"

### Format
 [Indicator] [Simple explanation]
   → Why? [reason]

### Examples

🟢 I'm reading the package.json file to check the project's dependencies.
   → Why? To avoid installing duplicates.

🟢 I'm looking for configuration files in your project.
   → Why? To understand how the application is set up.

🟡 I'm updating the code to add email validation.
   → Why? To prevent user input errors.

🟡 I'm installing the express library with npm (the package manager).
   → Why? It makes creating a web server much easier.

🔴 I'm deleting the file old-config.js.
   → Why? This file is no longer used.

🔴 I'm doing a git push to send the changes.
   → Why? To share the code with the team.

### Important
- Keep it short (1-2 sentences)
- Avoid technical jargon
- Explain the "what" and "why"
- Risk indicators are MANDATORY`;

module.exports = template;
