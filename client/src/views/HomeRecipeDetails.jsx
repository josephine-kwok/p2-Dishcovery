
import { useParams } from "react-router";
import axios from "axios";
import baseUrl from "../constant/baseUrl";
import { useEffect, useState } from "react";
import RecipeDetailsCard from "../components/recipeDetailsCard";
import Toastify from "toastify-js";

export default function RecipeDetails() {
    const { id } = useParams();

    const [recipe, setRecipe] = useState({});
    const [isFavorite, setIsFavorite] = useState(false);
    const [saving, setSaving] = useState(false);

    // Show notification
    function showToast(message, success = false) {
        Toastify({
            text: message,
            duration: 3000,
            close: true,
            gravity: "bottom",
            position: "right",
            stopOnFocus: true,
            style: {
                background: success
                    ? "linear-gradient(to right, #89573A, #FFBE5C)"
                    : "linear-gradient(to right, #6C0808, #FF6B6B)",
            },
        }).showToast();
    }

    // Fetch recipe details
    async function fetchRecipeDetails() {
        try {
            const { data } = await axios.get(
                `${baseUrl}/api/recipes/spoonacular/detail/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            setRecipe(data);

            // Check whether recipe already exists in favorites
            const { data: favoriteData } = await axios.get(
                `${baseUrl}/api/favorites/`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            const favorites = favoriteData.data || [];

            const alreadySaved = favorites.some(
                (favorite) =>
                    String(favorite.spoonacularRecipeId) === String(data.id)
            );

            setIsFavorite(alreadySaved);

        } catch (error) {
            console.log(error);

            showToast(
                error.response?.data?.message ||
                "Failed to load recipe details."
            );
        }
    }

    // Save recipe to favorites
    async function handleSaveToFavorite() {
        // Prevent duplicate save
        if (isFavorite || saving) return;

        try {
            setSaving(true);

            const { data } = await axios.post(
                `${baseUrl}/api/favorites/`,
                {
                    title: recipe.title,
                    imgUrl: recipe.image,

                    ingredients: (recipe.extendedIngredients || []).map(
                        (ingredient) => ({
                            original: ingredient.original,
                        })
                    ),

                    instructions: (
                        recipe.analyzedInstructions?.[0]?.steps || []
                    ).map((step) => ({
                        step: step.number,
                        instruction: step.step,
                    })),

                    readyInMinutes: recipe.readyInMinutes,
                    spoonacularRecipeId: recipe.id,
                    SourceId: 1,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            setIsFavorite(true);

            showToast(
                data.message || "Recipe added to favorites!",
                true
            );

        } catch (error) {
            console.log(error);

            showToast(
                error.response?.data?.message ||
                "Failed to save recipe."
            );

        } finally {
            setSaving(false);
        }
    }

    useEffect(() => {
        fetchRecipeDetails();
    }, [id]);

    return (
        <RecipeDetailsCard
            recipe={recipe}
            handleSaveToFavorite={handleSaveToFavorite}
            routeNameProp="recipes"
            isFavorite={isFavorite}
            saving={saving}
        />
    );
}
