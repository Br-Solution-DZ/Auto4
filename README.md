# NOVA AUTO — site vitrine e-commerce automobile

Template professionnel **HTML5 + CSS3 + JavaScript pur**, bilingue français/arabe, conçu pour un showroom automobile algérien et directement compatible avec **GitHub Pages**.

## Aperçu des fonctions

- Hero plein écran avec vidéo locale et image de secours
- Effet parallax et animations au défilement
- Version française et arabe avec RTL automatique
- Catalogue filtrable, recherche et tri par prix/date
- Panier sauvegardé dans le navigateur (`localStorage`)
- Commande et demandes produit via WhatsApp
- Galerie avec lightbox, navigation clavier et gestes tactiles
- Services, reprise, avis clients et CTA
- Google Maps intégré
- Badge dynamique « Ouvert / Fermé » basé sur l'heure d'Alger
- Responsive mobile, tablette et desktop
- Accessibilité : navigation clavier, focus visible, réduction des animations
- Aucun framework, aucune dépendance et aucun build

## Structure

```text
nova-auto-showroom/
├── index.html
├── styles.css
├── script.js
├── hero-video.mp4       ← à ajouter vous-même
├── favicon.svg
├── robots.txt
├── .nojekyll
└── assets/
    └── images/
        ├── hero-poster.jpg
        ├── hero-poster.webp
        ├── vehicle-*.webp
        └── gallery-*.webp
```

## 1. Ajouter la vidéo du hero

Déposez votre vidéo directement à la racine du projet sous le nom exact :

```text
hero-video.mp4
```

Recommandations :

- format : MP4 / H.264 ;
- ratio : 16:9 ;
- résolution : 1920 × 1080 ;
- durée idéale : 8 à 20 secondes, en boucle ;
- poids conseillé : moins de 12 Mo ;
- vidéo sans piste audio si possible.

Si la vidéo est absente ou ne charge pas, `assets/images/hero-poster.webp` s'affiche automatiquement.

## 2. Modifier WhatsApp et les coordonnées

Au début de `script.js`, modifiez :

```js
const CONFIG = {
  businessName: "NOVA AUTO",
  whatsappNumber: "213550000000",
  phoneDisplay: "+213 (0) 550 00 00 00",
  timeZone: "Africa/Algiers"
};
```

Le numéro WhatsApp doit être saisi **sans `+`, sans espace et sans tiret**.

Dans `index.html`, recherchez puis remplacez également :

- `NOVA AUTO` ;
- `+213550000000` ;
- `+213 (0) 550 00 00 00` ;
- `Route de Chréa, Blida` ;
- `contact@nova-auto.dz` ;
- les liens Instagram, Facebook et TikTok ;
- RC, NIF et NIS.

> Les coordonnées, prix, véhicules, témoignages et données légales fournis sont des exemples. Remplacez-les avant une mise en production.

## 3. Modifier les véhicules

Le catalogue se trouve dans le tableau `products` de `script.js`. Chaque véhicule contient ses textes français et arabes :

```js
{
  id: "aurora-x7",
  reference: "NA-2501",
  category: "suv",
  name: { fr: "Aurora X7 Hybrid", ar: "أورورا X7 هايبرد" },
  price: 8990000,
  image: "assets/images/vehicle-aurora.webp"
}
```

Catégories disponibles :

- `suv`
- `sedan`
- `city`
- `electric`
- `premium`

Vous pouvez ajouter ou supprimer des objets sans toucher au HTML.

## 4. Modifier les horaires

Les horaires visibles sont dans `index.html`. Le calcul dynamique se trouve dans l'objet `schedule` de `script.js` :

```js
const schedule = {
  Sun: { open: 9 * 60, close: 18 * 60 + 30, closeLabel: "18:30" },
  // ...
  Fri: null,
  Sat: { open: 10 * 60, close: 17 * 60, closeLabel: "17:00" }
};
```

`null` signifie que le showroom est fermé toute la journée.

## 5. Modifier Google Maps

Dans `index.html`, recherchez l'iframe `id="mapFrame"`, puis remplacez la valeur de `src` par votre adresse :

```html
https://www.google.com/maps?q=VOTRE+ADRESSE&output=embed
```

Modifiez aussi le lien « Obtenir l'itinéraire » situé juste après l'iframe.

## 6. Tester en local

Aucun build n'est nécessaire. Vous pouvez ouvrir `index.html` directement ou lancer un serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrez `http://localhost:8000`.

## 7. Publier sur GitHub Pages

1. Créez un dépôt GitHub.
2. Ajoutez tous les fichiers du dossier, y compris `assets/` et `.nojekyll`.
3. Faites un commit puis un push sur la branche `main`.
4. Dans le dépôt : **Settings → Pages**.
5. Choisissez **Deploy from a branch**.
6. Sélectionnez `main` et `/ (root)` puis enregistrez.

L'URL aura généralement cette forme :

```text
https://votre-utilisateur.github.io/nom-du-depot/
```

Tous les chemins utilisés par le site sont relatifs et fonctionnent donc dans un sous-dossier GitHub Pages.

## Checklist avant publication

- [ ] Ajouter `hero-video.mp4`
- [ ] Remplacer le nom et le logo si nécessaire
- [ ] Mettre le vrai numéro WhatsApp et téléphone
- [ ] Mettre la vraie adresse et la carte Google Maps
- [ ] Remplacer les véhicules, prix et photos
- [ ] Vérifier chaque traduction arabe
- [ ] Mettre les vrais horaires
- [ ] Remplacer RC, NIF et NIS
- [ ] Mettre les vrais réseaux sociaux
- [ ] Remplacer les témoignages de démonstration par des avis autorisés
- [ ] Renseigner une URL absolue pour `og:image` après publication

## Compatibilité

Navigateurs modernes : Chrome, Edge, Firefox et Safari. La mise en page est optimisée à partir de 320 px de largeur et respecte `prefers-reduced-motion`.
