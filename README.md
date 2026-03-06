
# Repo-lens.com

Ceci est l'application Repo-lens.com, un outil d'analyse de code intelligent.

## Comment changer l'image d'accueil par une image locale ?

1. J'ai créé le dossier `public` à la racine pour vous.
2. Déposez votre fichier image (ex: `hero.png`) dans ce dossier `public`.
3. Ouvrez le fichier `src/app/lib/placeholder-images.json`.
4. Modifiez la ligne `"imageUrl"` de l'objet avec l'id `"hero-bg"` pour mettre le chemin de votre image : `"imageUrl": "/hero.png"`.
5. Enregistrez, et l'image sera mise à jour automatiquement sur la page d'accueil.
