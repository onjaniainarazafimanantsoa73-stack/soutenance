# Résumé Rapide - Site ASMIL Toliara

Guide de référence rapide pour comprendre et modifier le code.

---

## 🗂️ STRUCTURE DES FICHIERS

\`\`\`
app/
├── page.tsx          → Page d'accueil (assemble tous les composants)
├── layout.tsx        → Structure globale + polices
└── globals.css       → Couleurs et styles

components/
├── navigation.tsx    → Menu (fixe en haut)
├── hero.tsx         → Section d'accueil
├── about.tsx        → À propos + valeurs
├── missions.tsx     → Missions + réalisations
├── formations.tsx   → Section formations
├── formations-carousel.tsx → Carousel qui défile
├── partners.tsx     → Liste des partenaires
├── contact.tsx      → Formulaire de contact
└── footer.tsx       → Pied de page

public/
└── logo-asmil.jpg   → Logo de l'institut
\`\`\`

---

## 🎨 CHANGER LES COULEURS

**Fichier :** `app/globals.css`

\`\`\`css
@theme inline {
  --color-primary: #dc2626;        /* Rouge principal */
  --color-primary-dark: #991b1b;   /* Rouge foncé */
}
\`\`\`

Pour changer la couleur principale, modifiez `--color-primary`.

---

## 📝 MODIFIER LE CONTENU

### Texte de la page d'accueil (Hero)
**Fichier :** `components/hero.tsx`

\`\`\`tsx
<h1>Institut ASMIL Toliara</h1>  {/* Titre principal */}
<p>Assimilation - Manage - Innovate and Lead</p>  {/* Sous-titre */}
\`\`\`

### Formations du carousel
**Fichier :** `components/formations-carousel.tsx`

\`\`\`tsx
const formations = [
  {
    title: "Anglais",
    description: "Cours d'anglais tous niveaux",
    icon: "🌍"
  },
  // Ajouter d'autres formations ici
]
\`\`\`

### Informations de contact
**Fichier :** `components/contact.tsx`

\`\`\`tsx
<p>Toliara Centre, Madagascar</p>
<p>+261 34 XX XXX XX</p>
<p>contact@asmil.mg</p>
\`\`\`

---

## 🎯 CONCEPTS CLÉS

### 1. Composant
Un bloc de code réutilisable :

\`\`\`tsx
export function MonComposant() {
  return <div>Contenu</div>
}
\`\`\`

### 2. State (État)
Variable qui peut changer :

\`\`\`tsx
const [isOpen, setIsOpen] = useState(false)
// isOpen = valeur actuelle
// setIsOpen = fonction pour changer la valeur
\`\`\`

### 3. Props
Passer des données à un composant :

\`\`\`tsx
<Carte titre="Formation" description="Cours" />
\`\`\`

### 4. Tailwind CSS
Classes pour le style :

\`\`\`tsx
className="bg-primary text-white p-4 rounded-lg"
// bg-primary = fond rouge
// text-white = texte blanc
// p-4 = padding de 16px
// rounded-lg = coins arrondis
\`\`\`

---

## 🔧 COMMANDES ESSENTIELLES

\`\`\`bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Créer une version de production
npm run build
\`\`\`

Le site sera accessible sur **http://localhost:3000**

---

## 🎪 COMMENT FONCTIONNE LE CAROUSEL

1. **Embla Carousel** contrôle le défilement
2. **Autoplay** change de slide toutes les 5 secondes
3. **Boutons** permettent de naviguer manuellement
4. **Points** indiquent la slide actuelle

**Pour modifier la vitesse :**

\`\`\`tsx
[Autoplay({ delay: 5000 })]  // 5000 = 5 secondes
\`\`\`

---

## 📱 RESPONSIVE DESIGN

Le site s'adapte automatiquement aux mobiles grâce à Tailwind :

\`\`\`tsx
className="hidden md:flex"
// hidden = caché sur mobile
// md:flex = visible sur écrans ≥768px
\`\`\`

---

## 🐛 PROBLÈMES COURANTS

### Le carousel ne défile pas
✅ Vérifier que `'use client'` est en haut du fichier

### Le menu mobile ne s'ouvre pas
✅ Vérifier que `useState` est importé

### Les couleurs ne s'appliquent pas
✅ Vérifier que `globals.css` est importé dans `layout.tsx`

---

## 📚 CLASSES TAILWIND UTILES

\`\`\`
Espacement :
p-4      = padding
m-4      = margin
gap-4    = espace entre éléments

Tailles :
w-full   = largeur 100%
h-screen = hauteur de l'écran

Flexbox :
flex              = display flex
items-center      = centrer verticalement
justify-between   = espacer horizontalement

Texte :
text-xl     = texte grand
font-bold   = texte gras
text-center = texte centré

Couleurs :
bg-primary    = fond rouge ASMIL
text-white    = texte blanc
hover:bg-red-700 = fond au survol
\`\`\`

---

## 🚀 DÉPLOIEMENT

### Option 1 : Vercel (Recommandé)
1. Cliquer sur "Publish" dans v0
2. Le site sera en ligne en 1 minute

### Option 2 : Télécharger
1. Cliquer sur les trois points (⋯)
2. Sélectionner "Download ZIP"
3. Utiliser la commande shadcn CLI

---

## 📞 AIDE

Pour toute question, référez-vous au **GUIDE-COMPLET.md** pour des explications détaillées.

**Ressources :**
- Next.js : https://nextjs.org/docs
- React : https://react.dev
- Tailwind CSS : https://tailwindcss.com/docs
