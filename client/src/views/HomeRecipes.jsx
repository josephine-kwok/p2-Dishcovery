
import { useState } from "react";
import IngredientCard from "../components/ingredientCard";
import RecipeCard from "../components/recipeCard";
import ingredients from "../data/ingredients";
import axios from "axios";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";

export default function HomeRecipes() {
    const [selectedIngredients, setSelectedIngredients] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [AIrecipe, setAIRecipe] = useState({});

    const [loadingAI, setLoadingAI] = useState(false);
    const [loadingSearch, setLoadingSearch] = useState(false);
    const max_ingredients = 4;

    // Toast notification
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
                    ? "linear-gradient(to right, #89573A, #B77B4D)"
                    : "linear-gradient(to right, #6C0808, #FF6B6B)",
            },
        }).showToast();
    }

    // Select ingredients
    function handleSelect(ingredientName) {
        setSelectedIngredients((prev) => {
            if (prev.includes(ingredientName)) {
                return prev.filter((item) => item !== ingredientName);
            }

            if (prev.length >= max_ingredients) {
                showToast("You can select up to 4 ingredients.");
                return prev;
            }

            return [...prev, ingredientName];
        });
    }

    // Search recipes using Spoonacular
    async function handleSearch() {
        if (selectedIngredients.length === 0) {
            showToast("Please select at least one ingredient.");
            return;
        }

        try {
            setLoadingSearch(true);

            const { data } = await axios.get(
                `${baseUrl}/api/recipes/spoonacular/search`,
                {
                    params: {
                        ingredients: selectedIngredients.join(","),
                    },
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            setRecipes(data);
        } catch (error) {
            console.log(error);
            showToast(
                error.response?.data?.message || "Unable to search recipes."
            );
        } finally {
            setLoadingSearch(false);
        }
    }

    // Generate AI recipe
    async function fetchAIGenerateRecipe() {
        try {
            setLoadingAI(true);

            const { data } = await axios.get(
                `${baseUrl}/api/recipes/ai/generate`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            setAIRecipe(data.data);
        } catch (error) {
            console.log(error);
            showToast(
                error.response?.data?.message ||
                "Unable to generate recipe."
            );
        } finally {
            setLoadingAI(false);
        }
    }

    // Clear AI recipe
    function handleClearAIRecipe() {
        setAIRecipe({});
    }

    // Add AI recipe to favorites
    async function handleSaveAIToFavorite() {
        if (!AIrecipe.title) return;

        try {
            await axios.post(
                `${baseUrl}/api/recipes/addAIToFavorite`,
                {
                    title: AIrecipe.title,
                    imgUrl: AIrecipe.image || null,
                    ingredients: AIrecipe.ingredients,
                    instructions: AIrecipe.instructions,
                    readyInMinutes: AIrecipe.readyInMinutes,
                    SourceId: 2,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            showToast("Recipe added to favorites!", true);
        } catch (error) {
            console.log(error);
            showToast(
                error.response?.data?.message ||
                "Unable to save recipe."
            );
        }
    }

    return (
        <div className="min-h-screen bg-[#F8F5F0] px-4 py-8 sm:px-6 lg:px-12">

            <div className="mx-auto max-w-7xl space-y-12">

                {/* HERO SECTION */}
                <section className="relative overflow-hidden rounded-3xl bg-[#89573A] px-6 py-12 text-white sm:px-12 sm:py-16">

                    <div className="relative z-10 max-w-2xl space-y-5">

                        <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
                            Your Personal Recipe Assistant
                        </span>

                        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                            Discover Your Next
                            <span className="block text-[#FFBE5C]">
                                Favorite Meal.
                            </span>
                        </h1>

                        <p className="max-w-lg text-sm leading-relaxed text-[#FCE6C5] sm:text-base">
                            Explore delicious recipes with ingredients you
                            already have or let AI create something special
                            just for you.
                        </p>

                        <button
                            onClick={() => {
                                document.getElementById("ingredient-section")
                                    ?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="rounded-xl bg-[#FFBE5C] px-6 py-3 font-semibold text-[#89573A] transition hover:bg-[#FFD18A]"
                        >
                            Explore Recipes →
                        </button>

                    </div>

                    <div className="pointer-events-none absolute -right-12 -top-16 hidden h-80 w-80 rounded-full border-[35px] border-white/10 lg:block" />

                    <div className="pointer-events-none absolute -bottom-32 right-24 hidden h-72 w-72 rounded-full bg-[#FFBE5C]/10 lg:block" />

                </section>


                {/* INGREDIENT SECTION */}
                <section id="ingredient-section" className="scroll-mt-8 space-y-6">

                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

                        <div className="space-y-2">

                            <p className="text-sm font-semibold uppercase tracking-widest text-[#B77B4D]">
                                Find Your Recipe
                            </p>

                            <h2 className="text-2xl font-bold text-[#4A3428] sm:text-3xl">
                                What's in your kitchen?
                            </h2>

                            <p className="text-sm text-[#8B8178]">
                                Select ingredients and discover what you can cook.
                            </p>

                        </div>

                        <div className="rounded-xl bg-[#FCE6C5] px-4 py-3 text-sm font-medium text-[#89573A]">
                            {selectedIngredients.length} / {max_ingredients} selected
                        </div>

                    </div>


                    {/* INGREDIENT CARDS */}
                    <div className="rounded-2xl border border-[#E9DED1] bg-white p-4 shadow-sm sm:p-6">

                        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">

                            {ingredients.map((ingredient) => (
                                <IngredientCard
                                    key={ingredient.id}
                                    ingredient={ingredient}
                                    onClick={() => handleSelect(ingredient.name)}
                                    isSelected={selectedIngredients.includes(
                                        ingredient.name
                                    )}
                                />
                            ))}

                        </div>

                        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#EEE8DF] pt-5 sm:flex-row sm:items-center">

                            <div className="flex flex-wrap gap-2">

                                {selectedIngredients.length === 0 ? (
                                    <p className="text-sm text-gray-400">
                                        No ingredients selected yet.
                                    </p>
                                ) : (
                                    selectedIngredients.map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-full bg-[#FCE6C5] px-3 py-1.5 text-xs font-semibold text-[#89573A]"
                                        >
                                            {item}
                                        </span>
                                    ))
                                )}

                            </div>

                            <div className="flex gap-3">

                                <button
                                    onClick={() => setSelectedIngredients([])}
                                    disabled={selectedIngredients.length === 0}
                                    className="rounded-xl border border-[#89573A] px-5 py-3 text-sm font-semibold text-[#89573A] transition hover:bg-[#FCE6C5] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Clear
                                </button>

                                <button
                                    onClick={handleSearch}
                                    disabled={
                                        selectedIngredients.length === 0 ||
                                        loadingSearch
                                    }
                                    className="rounded-xl bg-[#89573A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#70432C] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {loadingSearch
                                        ? "Searching..."
                                        : "Search Recipes →"}
                                </button>

                            </div>

                        </div>

                    </div>

                </section>


                {/* AI GENERATOR SECTION */}
                <section className="space-y-6">

                    <div className="space-y-2">

                        <p className="text-sm font-semibold uppercase tracking-widest text-[#B77B4D]">
                            Powered by AI
                        </p>

                        <h2 className="text-2xl font-bold text-[#4A3428] sm:text-3xl">
                            Let AI Inspire Your Cooking
                        </h2>

                        <p className="text-sm text-[#8B8178]">
                            Not sure what to cook? Let AI surprise you with a
                            delicious recipe.
                        </p>

                    </div>


                    <div className="overflow-hidden rounded-2xl border border-[#E9DED1] bg-white shadow-sm">

                        {/* AI HEADER */}
                        <div className="flex flex-col justify-between gap-4 bg-[#FCE6C5] px-5 py-6 sm:flex-row sm:items-center sm:px-8">

                            <div className="space-y-2">

                                <h3 className="text-xl font-bold text-[#89573A]">
                                    Your AI Recipe Generator ✨
                                </h3>

                                <p className="text-sm text-[#785B48]">
                                    A little inspiration for your next meal.
                                </p>

                            </div>

                            <button
                                onClick={fetchAIGenerateRecipe}
                                disabled={loadingAI}
                                className="rounded-xl bg-[#89573A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#70432C] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loadingAI
                                    ? "Generating..."
                                    : AIrecipe.title
                                        ? "Generate Another ✨"
                                        : "Generate Recipe ✨"}
                            </button>

                        </div>


                        {/* AI RECIPE CONTENT */}
                        <div className="p-5 sm:p-8">

                            {loadingAI ? (

                                <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-center">

                                    <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#FCE6C5] border-t-[#89573A]" />

                                    <h3 className="font-semibold text-[#89573A]">
                                        Creating something delicious...
                                    </h3>

                                    <p className="text-sm text-gray-400">
                                        Please wait while AI prepares your recipe.
                                    </p>

                                </div>

                            ) : !AIrecipe.title ? (

                                <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-center">

                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FCE6C5] text-4xl">
                                        🍳
                                    </div>

                                    <h3 className="text-xl font-bold text-[#4A3428]">
                                        Ready to discover something new?
                                    </h3>

                                    <p className="max-w-md text-sm leading-relaxed text-gray-500">
                                        Click the Generate Recipe button and
                                        let AI create a delicious recipe for
                                        your next cooking adventure.
                                    </p>

                                </div>

                            ) : (

                                <div className="space-y-8">

                                    {/* RECIPE TITLE */}
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                        <div className="space-y-2">

                                            <span className="inline-block rounded-full bg-[#FCE6C5] px-3 py-1 text-xs font-semibold text-[#89573A]">
                                                AI Generated Recipe
                                            </span>

                                            <h3 className="text-2xl font-bold text-[#4A3428] sm:text-3xl">
                                                {AIrecipe.title}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                Ready in {AIrecipe.readyInMinutes} minutes
                                            </p>

                                        </div>

                                        <button
                                            onClick={handleSaveAIToFavorite}
                                            className="rounded-xl bg-[#89573A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#70432C]"
                                        >
                                            ♡ Add to Favorites
                                        </button>

                                    </div>


                                    {/* RECIPE IMAGE */}
                                    {AIrecipe.image && (
                                        <div className="overflow-hidden rounded-2xl">

                                            <img
                                                src={AIrecipe.image}
                                                alt={AIrecipe.title}
                                                className="max-h-[400px] w-full object-cover"
                                            />

                                        </div>
                                    )}


                                    {/* INGREDIENTS & INSTRUCTIONS */}
                                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

                                        {/* INGREDIENTS */}
                                        <div className="space-y-4">

                                            <h4 className="border-b border-[#EEE8DF] pb-3 text-xl font-bold text-[#89573A]">
                                                Ingredients
                                            </h4>

                                            <ul className="space-y-3">

                                                {AIrecipe.ingredients?.map(
                                                    (ingredient, index) => (
                                                        <li
                                                            key={index}
                                                            className="flex items-start gap-3 text-sm leading-relaxed text-[#5B5149]"
                                                        >

                                                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FFBE5C]" />

                                                            {ingredient.original}

                                                        </li>
                                                    )
                                                )}

                                            </ul>

                                        </div>


                                        {/* INSTRUCTIONS */}
                                        <div className="space-y-4">

                                            <h4 className="border-b border-[#EEE8DF] pb-3 text-xl font-bold text-[#89573A]">
                                                Instructions
                                            </h4>

                                            <ol className="space-y-4">

                                                {AIrecipe.instructions?.map(
                                                    (step, index) => (
                                                        <li
                                                            key={index}
                                                            className="flex items-start gap-3"
                                                        >

                                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FCE6C5] text-xs font-bold text-[#89573A]">
                                                                {index + 1}
                                                            </span>

                                                            <p className="pt-1 text-sm leading-relaxed text-[#5B5149]">
                                                                {step.instruction}
                                                            </p>

                                                        </li>
                                                    )
                                                )}

                                            </ol>

                                        </div>

                                    </div>


                                    {/* CLEAR BUTTON */}
                                    <div className="flex justify-end border-t border-[#EEE8DF] pt-5">

                                        <button
                                            onClick={handleClearAIRecipe}
                                            className="rounded-xl border border-[#89573A] px-5 py-2.5 text-sm font-semibold text-[#89573A] transition hover:bg-[#FCE6C5]"
                                        >
                                            Clear Recipe
                                        </button>

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>

                </section>


                {/* SEARCH RESULTS SECTION */}
                <section className="space-y-6">

                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

                        <div className="space-y-2">

                            <p className="text-sm font-semibold uppercase tracking-widest text-[#B77B4D]">
                                Explore & Discover
                            </p>

                            <h2 className="text-2xl font-bold text-[#4A3428] sm:text-3xl">
                                Recipes for You
                            </h2>

                            <p className="text-sm text-[#8B8178]">
                                Delicious ideas based on your selected ingredients.
                            </p>

                        </div>

                        {recipes.length > 0 && (
                            <span className="text-sm font-medium text-[#89573A]">
                                {recipes.length} recipes found
                            </span>
                        )}

                    </div>


                    {/* RECIPE RESULTS */}
                    {recipes.length === 0 ? (

                        <div className="rounded-2xl border border-dashed border-[#D8C8B8] bg-white px-5 py-16 text-center">

                            <div className="mb-4 text-4xl">
                                🥘
                            </div>

                            <h3 className="font-bold text-[#4A3428]">
                                No recipes to display yet
                            </h3>

                            <p className="mt-2 text-sm text-gray-400">
                                Select your ingredients above to discover
                                delicious recipes.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {recipes.map((recipe) => (
                                <RecipeCard
                                    key={recipe.id}
                                    recipe={recipe}
                                    routeNameProp="recipes"
                                />
                            ))}

                        </div>

                    )}

                </section>

            </div>

        </div>
    );
}
