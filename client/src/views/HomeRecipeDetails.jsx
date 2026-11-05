import { useParams } from "react-router"
import axios from 'axios'
import baseUrl from "../constant/baseUrl";
import { useEffect, useState } from "react";
import RecipeDetailsCard from "../components/recipeDetailsCard";

export default function RecipeDetails() {
    const { id } = useParams()
    const [recipe, setRecipe] = useState({})

    async function fetchRecipeDetails() {
        try {
            const { data } = await axios.get(`${baseUrl}/api/recipes/spoonacular/detail/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            setRecipe(data)
        } catch (error) {
            console.log(error);

        }
    }

    async function handleSaveToFavorite() {
        try {
            const { data } = await axios.post(`${baseUrl}/api/favorites/`, {
                title: recipe.title,
                imgUrl: recipe.image,
                ingredients: recipe.extendedIngredients.map((ingredient) => ({
                    original: ingredient.original
                })),

                instructions: recipe.analyzedInstructions[0].steps.map((step) => ({
                    step: step.number,
                    instruction: step.step
                })),

                readyInMinutes: recipe.readyInMinutes,
                spoonacularRecipeId: recipe.id,
                SourceId: 1
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`
                    }
                })
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchRecipeDetails()
    }, [])

    return (
        <>
            <RecipeDetailsCard recipe={recipe} handleSaveToFavorite={handleSaveToFavorite} routeNameProp="recipes" />
        </>
    )
}