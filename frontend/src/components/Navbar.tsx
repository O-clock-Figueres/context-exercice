import { NavLink } from 'react-router';
import type IRecipe from '../@types/recipe';
import './Navbar.css';
import { useAuth } from '../context/AuthContext';

interface INavbarProps {
  recipes: IRecipe[];
}

export default function Navbar({ recipes }: INavbarProps) {
  const { isLoggedIn } = useAuth();
  return (
    <nav className="leftBloc">
      <ul>
        <li className="nav-item">
          <NavLink className="nav-link" to="/">
            Accueil
          </NavLink>
        </li>
        {recipes.map((recipe) => (
          <li className="nav-item" key={recipe.id}>
            <NavLink className="nav-link" to={`/recipe/${recipe.slug}`}>
              {recipe.title}
            </NavLink>
          </li>
        ))}
        {isLoggedIn && (
          <li className="nav-item">
            <NavLink className="nav-link" to="/favorites">
              Favoris
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}
