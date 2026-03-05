import React, { createContext, useContext, useEffect, useState } from "react";
import type IRecipe from "../@types/recipe";

interface IRecipesContext{
    recipes : IRecipe[]
    loading: boolean
    getRecipeBySlug: (slug : string) => IRecipe | undefined
}

interface IProps {
    children : React.ReactNode
}

export const RecipesContext = createContext<IRecipesContext | undefined>(undefined)

export function useRecipescontext() {
    const ctx = useContext(RecipesContext)
    if(!ctx) {
        throw new Error("RecipesContext has not been initialised")
    }
    return ctx
}

export default function RecipesContextProvider({children} : IProps) {

    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(false)

    function getRecipeBySlug(slug : string) {
        return recipes.find((recipe : IRecipe) => recipe.slug === slug);
    }

    useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/recipes');
        const data = await response.json();
        setRecipes(data);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      }
      setLoading(false);
    };
        fetchRecipes();
  }, []);

    return <RecipesContext.Provider value={{recipes, loading, getRecipeBySlug}} >
        {children}
    </RecipesContext.Provider>
}