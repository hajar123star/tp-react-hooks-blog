# TP React Hooks - Application de Blog

Ce TP a pour objectif de mettre en pratique l'utilisation des Hooks React (useState, useEffect, useCallback, useMemo) ainsi que la création de Hooks personnalisés à travers une application de blog simple.

## Installation et configuration initiale

1. Cloner le dépôt :
```bash
git clone https://github.com/pr-daaif/tp-react-hooks-blog.git
cd tp-react-hooks-blog
```

2. Créer votre propre dépôt sur Github et changer le remote :
```bash
# Supprimer le remote origine
git remote remove origin

# Ajouter votre nouveau remote
git remote add origin https://github.com/[votre-username]/tp-react-hooks-blog.git

# Premier push
git push -u origin main
```

3. Installer les dépendances :
```bash
npm install
```

4. Lancer l'application :
```bash
npm start
```

## Instructions pour le TP

Pour chaque exercice :
1. Lisez attentivement l'énoncé
2. Implémentez la solution
3. Testez votre implémentation (pensez à faire des copies d'écran)
4. Mettez à jour la section correspondante dans ce README avec :
   - Une brève explication de votre solution
   - Des captures d'écran montrant le fonctionnement
   - Les difficultés rencontrées et comment vous les avez résolues
5. Commitez vos changements avec un message descriptif

### Exercice 1 : État et Effets 
#### Objectif : Implémenter l'affichage et la recherche de posts

- [ ] 1.1 Compléter le hook `usePosts` pour récupérer les posts depuis l'API dummyjson.com
- [ ] 1.2 Implémenter le composant `PostList` pour afficher les posts
- [ ] 1.3 Ajouter la fonctionnalité de recherche par titre ou contenu dans `PostSearch`
- [ ] 1.4 Documenter votre solution ici

_Votre réponse pour l'exercice 1 :_
```
Expliquez votre solution ici
[Ajoutez vos captures d'écran]
Le hook personnalisé `usePosts` gère la récupération des articles depuis l'API 
`dummyjson.com/posts`, ainsi que la pagination et le filtrage par recherche ou par tag.

**Fonctionnement :**
- Le hook expose un objet contenant `posts`, `loading`, `error`, `page`, `total`, 
  `hasMore` et la fonction `loadMore`.
- La fonction `fetchPosts` construit dynamiquement l'URL de l'API selon qu'un terme 
  de recherche (`searchTerm`) ou un tag (`tag`) est fourni.
- Un premier `useEffect` réinitialise et recharge les posts dès que `searchTerm`, 
  `tag` ou `limit` changent.
- Un second `useEffect` charge la page suivante lorsque `page` est incrémenté via 
  `loadMore`, tout en évitant un double appel au montage grâce à `isFirstRender`.
- Le composant `App` utilise le hook via :
```javascript
  const { posts, loading, error, hasMore, loadMore } = usePosts({ searchTerm });
```
  puis transmet ces valeurs en props au composant `PostList`, chargé de l'affichage.
- `PostList` affiche chaque post sous forme de carte (titre, auteur, extrait, 
  réactions, tags), gère l'état vide (aucun résultat), l'indicateur de chargement, 
  et le bouton "Charger plus" en mode pagination classique (`infiniteScroll={false}`).

**Difficulté rencontrée :**
Le hook `usePosts` n'était initialement pas appelé dans `App.js`, et `<PostList />` 
était rendu sans props, ce qui empêchait tout affichage des données malgré une API 
fonctionnelle. La correction a consisté à instancier le hook et à transmettre 
correctement `posts`, `loading`, `hasMore` et `onLoadMore` au composant.

![Modale ouverte](docs/screenshots/allposts.png)
![Modale ouverte](docs/screenshots/search_blog.png)

```

### Exercice 2 : Hooks Personnalisés
#### Objectif : Créer des hooks réutilisables

- [ ] 2.1 Créer le hook `useDebounce` pour optimiser la recherche
- [ ] 2.2 Créer le hook `useLocalStorage` pour persister les préférences utilisateur
- [ ] 2.3 Utiliser ces hooks dans l'application
- [ ] 2.4 Documenter votre solution ici

_Votre réponse pour l'exercice 2 :_
```
Expliquez votre solution ici
[Ajoutez vos captures d'écran]
`useDebounce` retarde la recherche de 500ms après que l'utilisateur arrête de taper, 
pour éviter un appel API à chaque lettre.

`useLocalStorage` sauvegarde le choix du mode de défilement (infini ou pagination) 
dans le navigateur, pour qu'il soit conservé même après rechargement de la page.

Les gestionnaires d'événements dans `App.js` utilisent `useCallback` pour éviter 
des re-rendus inutiles.

![Modale ouverte](docs/screenshots/usedebounce_search.png)

```

### Exercice 3 : Optimisation et Context
#### Objectif : Gérer le thème global et optimiser les rendus

- [ ] 3.1 Créer le `ThemeContext` pour gérer le thème clair/sombre
- [ ] 3.2 Implémenter le composant `ThemeToggle`
- [ ] 3.3 Utiliser `useCallback` et `useMemo` pour optimiser les performances
- [ ] 3.4 Documenter votre solution ici

_Votre réponse pour l'exercice 3 :_
```
Expliquez votre solution ici
[Ajoutez vos captures d'écran]

`ThemeContext` et `ThemeProvider` gèrent le thème clair/sombre globalement, avec 
persistance via `useLocalStorage`. Le hook `useTheme` permet à n'importe quel 
composant d'y accéder facilement.

`buildApiUrl` est mémorisée avec `useCallback` pour éviter de la recréer à chaque 
rendu.

`useMemo` calcule les tags uniques à partir des posts chargés, sans refaire le 
calcul à chaque rendu.

`PostList` est optimisé avec `React.memo` pour éviter les re-renders inutiles. 

![Modale ouverte](docs/screenshots/mode_clair.png)
![Modale ouverte](docs/screenshots/mode_sombre.png)
```

### Exercice 4 : Fonctionnalités avancées
#### Objectif : Ajouter des fonctionnalités de chargement et détail

- [ ] 4.1 Implémenter le chargement infini des posts avec `useIntersectionObserver`
- [ ] 4.2 Créer le composant `PostDetails` pour afficher les détails d'un post
- [ ] 4.3 Ajouter la fonctionnalité de filtrage par tags
- [ ] 4.4 Documenter votre solution ici

_Votre réponse pour l'exercice 4 :_
```
Expliquez votre solution ici
[Ajoutez vos captures d'écran]
- useIntersectionObserver détecte la visibilité d'un élément sentinelle pour déclencher le chargement automatique en mode défilement infini.
- PostDetails affiche le contenu complet d'un post avec ses réactions, tags cliquables et adaptation au thème sombre.
- fetchPostById charge un post individuel via l'API DummyJSON avec gestion des états loading et error.
Le modal PostDetails dans App s'affiche au clic sur un post et se ferme au clic sur un tag (avec filtre) ou sur le bouton retour.

![Modale ouverte](docs/screenshots/detail_post.png)
![Modale ouverte](docs/screenshots/search_tag.png)
```

## Structure détaillée du projet

```
📁 ./
├─ 📄 README.md
├─ 📄 package.json
├─ 📁 public/
│  └─ 📄 index.html
└─ 📁 src/
   ├─ 📄 App.js               # Composant principal de l'application
   ├─ 📄 App.css              # Styles CSS de l'application
   ├─ 📁 components/
   │  ├─ 📄 PostList.js       # Liste des posts
   │  ├─ 📄 PostSearch.js     # Barre de recherche
   │  ├─ 📄 PostDetails.js    # Détails d'un post
   │  ├─ 📄 ThemeToggle.js    # Bouton pour changer de thème
   │  └─ 📄 LoadingSpinner.js # Indicateur de chargement
   ├─ 📁 hooks/
   │  ├─ 📄 usePosts.js       # Hook pour gérer les posts
   │  ├─ 📄 useDebounce.js    # Hook pour débouncer les valeurs
   │  ├─ 📄 useLocalStorage.js # Hook pour gérer le localStorage
   │  └─ 📄 useIntersectionObserver.js # Hook pour le chargement infini
   ├─ 📁 context/
   │  └─ 📄 ThemeContext.js   # Contexte pour le thème
   ├─ 📄 index.css
   └─ 📄 index.js
```

## Ressources utiles

- Documentation de l'API: [https://dummyjson.com/docs/posts](https://dummyjson.com/docs/posts)
- Documentation React Hooks: [https://fr.reactjs.org/docs/hooks-intro.html](https://fr.reactjs.org/docs/hooks-intro.html)
- Guide sur les hooks personnalisés: [https://fr.reactjs.org/docs/hooks-custom.html](https://fr.reactjs.org/docs/hooks-custom.html)

## Rendu

- Ajoutez l'URL de votre dépôt Github dans **Classroom** et envoyez la réponse dès le démarrage de votre projet.
- Les push doivent se faire au fur et à mesure que vous avancez dans votre projet.
- Le README.md doit être à jour avec vos réponses et captures d'écran.
- Chaque exercice doit faire l'objet d'au moins un commit avec un message mentionnant le numéro de l'exercice.

---

# Documentation de l'API dummyjson - Posts

Pour réaliser ce TP, vous utiliserez l'API dummyjson.com qui fournit des données fictives de posts de blog. Voici les points d'entrée que vous utiliserez :

## Points d'entrée API

### Récupérer tous les posts
```
GET https://dummyjson.com/posts
```

Paramètres de requête optionnels :
- `limit` : nombre de posts à récupérer (défaut: 30)
- `skip` : nombre de posts à sauter (pour la pagination)

Exemple : `https://dummyjson.com/posts?limit=10&skip=10`

### Récupérer un post spécifique
```
GET https://dummyjson.com/posts/{id}
```

Exemple : `https://dummyjson.com/posts/1`

### Rechercher des posts
```
GET https://dummyjson.com/posts/search?q={terme}
```

Exemple : `https://dummyjson.com/posts/search?q=love`

### Récupérer les posts par tag
```
GET https://dummyjson.com/posts/tag/{tag}
```

Exemple : `https://dummyjson.com/posts/tag/history`

## Format de réponse

### Liste de posts

```json
{
  "posts": [
    {
      "id": 1,
      "title": "His mother had always taught him",
      "body": "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or whose decisions had led them astray.",
      "userId": 9,
      "tags": ["history", "american", "crime"],
      "reactions": 2
    },
    ...
  ],
  "total": 150,
  "skip": 0,
  "limit": 30
}
```

### Post unique

```json
{
  "id": 1,
  "title": "His mother had always taught him",
  "body": "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or whose decisions had led them astray.",
  "userId": 9,
  "tags": ["history", "american", "crime"],
  "reactions": 2
}
```

## Conseils d'utilisation

- Pour la pagination, utilisez les paramètres `limit` et `skip`
- Pour calculer le nombre total de pages, utilisez la formule : `Math.ceil(total / limit)`
- Pour implémenter le défilement infini, chargez plus de posts quand l'utilisateur atteint le bas de la page
- Pour la recherche, utilisez le point d'entrée `/posts/search` avec le paramètre `q`
- Vous pouvez combiner les paramètres de recherche avec les paramètres de pagination
