# Boutique Connectée — POC

Interface minimaliste (HTML/CSS/JS vanilla) qui affiche des produits récupérés dynamiquement depuis une API.

## Structure

- `index.html` — page principale
- `style.css` — mise en page responsive (grid de cartes)
- `script.js` — fetch du fichier `.env` puis de l'API, rendu dynamique
- `.env` — contient l'URL de l'API (`API_URL=...`)
- `api/products.json` — mock API pour tester localement

## Utilisation

### 1. Modifier l'API

Ouvre `.env` et change la valeur de `API_URL` :

```
API_URL=https://mon-api.com/produits
```

L'API doit renvoyer un **tableau JSON** d'objets avec ces champs :

```json
[
  {
    "id": 1,
    "name": "Nom du produit",
    "price": 99.99,
    "image": "https://url-de-l-image.jpg",
    "description": "Courte description"
  }
]
```

> **CORS :** si l'API est externe, son serveur doit autoriser les requêtes cross-origin (`Access-Control-Allow-Origin: *`).

### 2. Tester localement

```bash
# Python 3
python -m http.server 8080

# Puis ouvrir http://localhost:8080
```

### 3. Déployer sur GitHub Pages

1. Crée un dépôt sur GitHub et pousse ces fichiers :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TON_USER/ton-repo.git
   git push -u origin main
   ```
2. Sur GitHub, va dans **Settings → Pages → Branch** et sélectionne `main`.
3. Le site sera visible à `https://ton-user.github.io/ton-repo/`

## Évolutions possibles

- Filtres par catégorie / prix
- Panier côté client (`localStorage`)
- Pagination ou infinite scroll
- Remplacer le mock `api/products.json` par une vraie API
