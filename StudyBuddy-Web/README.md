# StudyBuddy Web

Version web de l'application StudyBuddy.

## Tester

Ouvrez index.html dans un navigateur. Les cours sont sauvegardes dans le navigateur avec localStorage.

## Intelligence artificielle

Les boutons Resume, Quiz, Fiches et Explication appellent /api/claude. Cette route est prevue pour Vercel afin de proteger la cle API.

## Publier sur Vercel

1. Mettez le dossier StudyBuddy-Web sur GitHub.
2. Importez le projet dans Vercel.
3. Ajoutez une variable d'environnement nommee ANTHROPIC_API_KEY.
4. Lancez le deploiement.
