# Portfolio Data Analyst & Développeur Python / Web

Portfolio responsive **React + Vite + Tailwind CSS** (Dark Tech, français).

## Prérequis
- Node.js 20.19+ ou 22.12+ recommandé
- npm

## Lancer le site

```bash
npm install
npm run dev
```

Ouvrir l'adresse locale affichée (habituellement http://localhost:5173).

## Personnaliser

1. Ouvrir `src/data.js` : remplacer `Votre Nom`, email, GitHub, LinkedIn, ville, description.
2. Mettre votre CV PDF à l'emplacement `public/cv.pdf` pour activer le bouton Télécharger CV.
3. Ajouter vos vraies captures dans `public/projects/` sous les noms `rfp.png`, `hospital.png` et `data.png` (ou modifier les chemins dans `src/data.js`). Tant que les images sont absentes, un espace réservé élégant s'affiche.
4. Ajouter les URL `github` et `demo` de chaque projet dans `src/data.js`. Laisser les champs vides pour masquer les boutons.
5. Modifier ou ajouter des projets dans le tableau `projects` de `src/data.js`.
6. Ajuster les couleurs dans `tailwind.config.js` et les styles dans `src/styles.css`.

**Important :** Les liens de profil sont des exemples et le CV n'est pas fourni. Les projets sont décrits à partir des informations connues, sans inventer de résultats chiffrés ni de liens publics.

## Production

```bash
npm run build
npm run preview
```

Le site compilé est dans `dist/`.

## Mise en ligne sur Vercel

1. Pousser le dossier sur GitHub.
2. Sur Vercel, choisir **Add New → Project** et importer le dépôt.
3. Framework : **Vite** ; commande de build : `npm run build` ; répertoire de sortie : `dist`.
4. Cliquer **Deploy**.

## Accessibilité
Navigation au clavier, titres sémantiques, menu mobile, contraste élevé, prise en compte des préférences de mouvement réduit.
