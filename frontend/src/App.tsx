import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import type IRecipe from './@types/recipe';
import Header from './components/Header';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import RecipePage from './pages/RecipePage';
import './App.css';
import { useAuth } from './context/AuthContext';
import ErrorPage from './pages/ErrorPage';
import FavoritesPage from './pages/FavoritesPage';
import { useRecipescontext } from './context/RecipesContext';
import FavoritesContextProvider from './context/FavoritesContext';

function App() {
  const location = useLocation();
  const { isLoggedIn } = useAuth();
  const {recipes, loading} = useRecipescontext()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [location.pathname]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container">
      <Navbar recipes={recipes} />
      <div className="rightBloc">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage recipes={recipes} />} />
            <Route path="/recipe/:slug" element={<RecipePage />} />
            {isLoggedIn && (
              <Route path="/favorites" element={<FavoritesContextProvider><FavoritesPage /></FavoritesContextProvider>} />
            )}
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
