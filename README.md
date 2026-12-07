# HETIC MARKET — Dashboard

Interface web minimaliste qui affiche les **bacs connectés** d'un marché intelligent (balance, caméra, écran, capteurs de remplissage).

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page dashboard |
| `style.css` | Design responsive, cartes de bacs avec capteurs LED |
| `script.js` | Lit `env.json` → fetch l'API → affiche les bacs dynamiquement |
| `env.json` | **Configuration** (URL de l'API). Compatible GitHub Pages (pas de `.env` !) |
| `hetic-market.json` | Mock API local (tes données de bacs) |

## Changer l'API

Modifie simplement `env.json` :

```json
{
  "API_URL": "https://ton-api.com/bacs"
}
```

L'API doit renvoyer un **tableau JSON** avec la structure des bacs HETIC MARKET.

> ⚠️ **CORS** : si l'API est externe, le serveur doit autoriser `Access-Control-Allow-Origin: *`.

## Déployer sur GitHub Pages

```bash
git init
git add .
git commit -m "HETIC MARKET dashboard v1"
git branch -M main
git remote add origin https://github.com/TON_USER/hetic-market.git
git push -u origin main
```

Puis sur GitHub : **Settings → Pages → Source** → sélectionne `main` et `/ (root)`.

L'URL sera : `https://ton-user.github.io/hetic-market/`

## Pourquoi `env.json` et pas `.env` ?

GitHub Pages **ne sert pas les fichiers cachés** (ceux commençant par un point). Un `fetch('.env')` échoue toujours en ligne. `env.json` est public et fonctionne partout.
