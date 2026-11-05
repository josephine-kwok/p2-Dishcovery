import { useParams } from "react-router"
import axios from 'axios'
import baseUrl from "../constant/baseUrl";
import { useEffect, useState } from "react";
import RecipeDetailsCard from "../components/recipeDetailsCard";
import Toastify from 'toastify-js'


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
            Toastify({
                text: error.response.data.message,
                duration: 3000,
                destination: "https://github.com/apvarun/toastify-js",
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "linear-gradient(to right, #6C0808, #FF6B6B)",
                },
                onClick: function () { } // Callback after click

            }).showToast();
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
             Toastify({
                text: error.response.data.message,
                duration: 3000,
                destination: "https://github.com/apvarun/toastify-js",
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "linear-gradient(to right, #6C0808, #FF6B6B)",
                },
                onClick: function () { } // Callback after click

            }).showToast();
            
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