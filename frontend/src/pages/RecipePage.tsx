import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import type IRecipe from '../@types/recipe';
import './RecipePage.css';
import ErrorPage from './ErrorPage';
import { useRecipescontext } from '../context/RecipesContext';

export default function RecipePage() {
  const params = useParams();
  const slug = params.slug as string;

  const {getRecipeBySlug, loading} = useRecipescontext()
  const recipe = getRecipeBySlug(slug)

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!recipe) {
    // en cas d'erreur, on redirige vers une url qui n'existe pas, et on ira donc sur notre page 404
    // return <Navigate to="/error" />; // mais remplace l'url
    // ou alors, on affiche directement le contenu de notre page d'erreur
    return <ErrorPage />;
  }
  return (
    <>
      <div className="recipe-header">
        <img src={recipe.thumbnail} alt={recipe.title} />
        <div className="infos">
          <h1 className="title">{recipe.title}</h1>
          <p>{recipe.difficulty}</p>
        </div>
      </div>
      <ul className="ingredients">
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>
            <span>
              {/* Affichage conditionnel de l'unité car parfois vide ("") */}
              {ingredient.quantity}
              {ingredient.unit && ` ${ingredient.unit}`}
            </span>{' '}
            {ingredient.name}
          </li>
        ))}
      </ul>
      <ul className="instructions">
        {recipe.instructions.map((instruction) => (
          <li key={instruction}>{instruction}</li>
        ))}
      </ul>
    </>
  );
}
