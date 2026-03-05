import { createContext, useContext, useEffect, useState } from "react";
import type IRecipe from "../@types/recipe";
import { useAuth } from "./AuthContext";

interface IFavoritesContext {
    favorites: IRecipe[]
}

interface IProps{
    children : React.ReactNode
}

const FavoritesContext = createContext<IFavoritesContext | undefined>(undefined)

export function useFavorites() {
    const ctx = useContext(FavoritesContext)
    if(!ctx) {
        throw new Error("RecipesContext has not been initialised")
    }
    return ctx
}

export default function FavoritesContextProvider({children} : IProps) {

    
    const { token } = useAuth();
    const [favorites, setFavorites] = useState<IRecipe[]>([]);

  useEffect(() => {
    async function fetchFavorites() {
      const response = await fetch('http://localhost:3000/api/favorites', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setFavorites(data.favorites);
    }
    fetchFavorites();
  }, []);

    return <FavoritesContext.Provider value={{favorites}}>
        {children}
    </FavoritesContext.Provider>
}