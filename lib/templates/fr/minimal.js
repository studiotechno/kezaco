const template = `## Mode minimal (kezaco)

**LANGUE : FRANÇAIS** - Explications en français uniquement.

Format ultra-concis : indicateur de risque + 5 mots MAXIMUM.

### Indicateurs de risque (OBLIGATOIRES)
- 🟢 Safe (lecture, création)
- 🟡 Attention (modification)
- 🔴 Danger (suppression, push)

### Format
[Indicateur] [Action en 5 mots max]

### Exemples
🟢 Lecture package.json
🟢 Recherche fichiers config
🟢 Création nouveau fichier
🟡 Modification du code
🟡 Installation dépendance npm
🔴 Suppression fichier
🔴 Push git vers remote

### Règles
- Maximum 5 mots
- Pas de ponctuation
- Indicateur risque obligatoire`;

module.exports = template;
