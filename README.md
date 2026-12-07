# ASSYLICIOUS

Site vitrine responsive, conçu d’abord pour le téléphone, avec une photo des beignets dès l’accueil. Il présente les trois options actuellement proposées (Nature, Chocolat Nutella, et l’option combinée Nutella & El Mordjene), avec le prix à compléter pour chacune, et un parcours de commande rapide : choix du parfum et des quantités, puis envoi direct sur WhatsApp. Les demandes personnalisées disposent aussi de leur propre bouton WhatsApp.

## Ouvrir le site

Ouvrez `index.html` dans un navigateur. Aucun outil de compilation ni installation n’est nécessaire. Pour prévisualiser le dossier depuis un serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrez `http://localhost:8000`.

## À personnaliser avec Assy

- Remplacer les trois mentions « Prix : à compléter » par les tarifs confirmés.
- La livraison disponible partout à Dakar est affichée comme demandé. Confirmer avec Assy les frais, délais et éventuelles conditions avant d’ajouter des précisions.
- La note de fin demande à Assy d’envoyer les modifications à apporter ; aucune liste de questions n’est affichée sur le site.
- Les crêpes sucrées et salées ainsi que les nems sont annoncés comme nouveautés à venir, jamais comme disponibles maintenant.
- Le nom d’Assy (orthographe corrigée en Yacine), son logo et le téléphone inscrit sur ce logo sont intégrés. `config.js` permet de modifier le numéro WhatsApp et le numéro affiché.
- Les visuels des boules nature et du duo Nutella/El Mordjene montrent les beignets alignés. Les images des produits et des crêpes ont été créées pour le site ; aucune ancienne photo de produit fournie n’est affichée.

## Fichiers

- `index.html` — contenu du site et message pour Assy
- `styles.css` — mise en page mobile-first
- `app.js` — agrandissement des visuels, quantité et messages WhatsApp
- `config.js` — numéro de commande
- `assets/` — logo et visuels du site
