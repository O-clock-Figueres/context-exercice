# Challenge : créer un RecipesContext 🍳

Dans l'application O'Recipes, les recettes sont actuellement gérées dans `App.tsx` et passées en **props** aux composants enfants (`HomePage`, `Navbar`). Cette approche fonctionne mais pose des problèmes de **props drilling** si l'application grandit.

**Votre mission** : refactoriser la gestion des recettes dans un Context dédié, en vous inspirant du `AuthContext` déjà existant.

## Étape 1 : analyser l'existant

1. Ouvrez `frontend/src/context/AuthContext.tsx` et observez sa structure :
   - Le type `AuthContextType`
   - La création du contexte avec `createContext()`
   - Le provider `AuthProvider` avec ses états
   - Le hook personnalisé `useAuth()`

2. Ouvrez `frontend/src/App.tsx` et repérez :
   - Où les recettes sont fetchées (`useEffect`)
   - Comment elles sont passées en props à `HomePage` et `Navbar`

## Étape 2 : créer le RecipesContext

Créez un fichier `frontend/src/context/RecipesContext.tsx` avec :

1. Un type pour votre contexte
2. Le contexte avec `createContext()`
3. Un provider `RecipesProvider` qui :

   - Gère les états `recipes` et `isLoading`
   - Fait le fetch des recettes au montage (déplacez la logique depuis `App.tsx`)
   - Expose les données via `value`

4. Un hook personnalisé `useRecipes()` qui :

   - Utilise `useContext()`
   - Lève une erreur si utilisé hors du provider

## Étape 3 : intégrer le provider

Dans `frontend/src/main.tsx`, ajoutez `RecipesProvider` dans l'arbre des providers (à côté de `AuthProvider`).

## Étape 4 : consommer le contexte

Modifiez les composants pour utiliser `useRecipes()` au lieu des props.

## Bonus

1. Ajoutez une fonction `getRecipeBySlug(slug: string)` dans le contexte pour éviter de refaire un fetch dans `RecipePage.tsx`.
2. Créez un `FavoritesContext` pour gérer les favoris de l'utilisateur connecté.
