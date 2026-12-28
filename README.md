This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Exercice CRUD MongoDB

### Page de démonstration

Lancez `npm.cmd run dev`, puis ouvrez [http://localhost:3000](http://localhost:3000). La page permet d’explorer les contacts et de tester les filtres, la mise à jour de Kefi Seif et la suppression des contacts de moins de 5 ans. Il s’agit d’une démo locale en mémoire : elle ne se connecte pas à MongoDB et ses changements sont réinitialisés au rechargement.

Copiez `.env.example` vers `.env.local`, puis renseignez `MONGODB_URI` avec une chaîne de connexion dont le mot de passe a été renouvelé. Le fichier `.env.local` est ignoré par Git ; ne partagez pas son contenu.

Dans MongoDB Atlas, autorisez l’adresse IP de votre machine et créez un utilisateur de base de données si nécessaire. Exécutez ensuite :

```bash
npm run mongodb:checkpoint
```

Le script crée la base `contact` et la collection `liste de contacts`, insère les cinq contacts, affiche les résultats des recherches, renomme Kefi Seif en Kefi Anis, supprime les contacts de moins de 5 ans et affiche la liste finale. Il exige une collection vide pour éviter de dupliquer ou d’écraser des données.

Pour les captures d’écran demandées, lancez le script dans le terminal de VS Code et capturez les résultats affichés, notamment la recherche par âge, la mise à jour et la liste finale.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
