import { Link } from 'react-router';
import './HomePage.css';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoritesPage() {

  const { favorites } = useFavorites()

  return (
    <>
      <h1 className="main-title">O'Recipes</h1>
      <h2 className="main-subtitle">Voici vos recettes favorites</h2>

      <div className="cardContainer">
        {favorites.map((recipe) => (
          <div className="card" key={recipe.id}>
            <img
              src={recipe.thumbnail}
              alt={recipe.title}
              className="card-img"
            />
            <h2 className="card-title">{recipe.title}</h2>
            <p className="card-difficulty">{recipe.difficulty}</p>
            <Link className="card-btn" to={`/recipe/${recipe.slug}`}>
              Voir la recette
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
