
# Repo-lens.com - Analyse de Code IA

## Comment changer l'image d'accueil par une image locale ?

1. Assurez-vous d'avoir un dossier nommé `public` à la racine de votre projet.
2. Déposez votre fichier image (ex: `hero.png`) dans ce dossier `public`.
3. Le fichier doit être nommé exactement `hero.png` (tout en minuscules).
4. L'application est déjà configurée pour lire ce fichier.

Si vous voulez utiliser un autre nom de fichier :
1. Ouvrez `src/lib/placeholder-images.json`.
2. Modifiez la valeur de `"imageUrl"` pour l'ID `"hero-bg"` (ex: `/mon-image.jpg`).
