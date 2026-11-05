import { useState } from "react";
import IngredientCard from "../components/ingredientCard";
import ingredients from "../data/ingredients";
import axios from 'axios'
import baseUrl from "../constant/baseUrl";
import RecipeCard from "../components/recipeCard";
import Toastify from 'toastify-js'


export default function HomeRecipes() {
    const [selectedIngredients, setSelectedIngredients] = useState([])
    const [recipes, setRecipes] = useState([])
    const max_ingredients = 4

    const [AIrecipe, setAIRecipe] = useState({})
    const [loadingAI, setLoadingAI] = useState(false)

    console.log(AIrecipe);


    function handleSelect(ingredientName) {
        if (selectedIngredients.includes(ingredientName)) { // -> item already inside array (return true)
            setSelectedIngredients(
                selectedIngredients.filter(item => item !== ingredientName) // -> remove item if user clicked on it again
            )
        } else {
            if (selectedIngredients.length >= max_ingredients) {
                return
            }
            setSelectedIngredients([...selectedIngredients, ingredientName])
        }
    }

    async function handleSearch() {
        try {
            const { data } = await axios.get(`${baseUrl}/api/recipes/spoonacular/search`, {
                params: {
                    ingredients: selectedIngredients.join(",")
                },
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            setRecipes(data)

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

    async function fetchAIGenerateRecipe() {
        try {
            setLoadingAI(false)
            const { data } = await axios.get(`${baseUrl}/api/recipes/ai/generate`, {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            setAIRecipe(data.data)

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

        } finally {
            setLoadingAI(true)
        }
    }

    function handleClearAIRecipe() {
        try {
            setAIRecipe({})
        } catch (error) {
            console.log(error);

        }
    }

    async function handleSaveAIToFavorite(){
        try {
            await axios.post(`${baseUrl}/api/recipes/addAIToFavorite`, {
                title: AIrecipe.title,
                imgUrl: AIrecipe.image || null,
                ingredients: AIrecipe.ingredients,
                instructions: AIrecipe.instructions,
                readyInMinutes: AIrecipe.readyInMinutes,
                SourceId: 2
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

    return (
        <>
            <div className="flex flex-[1.4] min-h-0 gap-5 p-2 ">
                {/* left side */}
                <div className=" w-full h-full border border-2 bg-[#EEE8DF]">
                    {/* select ingredient text */}
                    <div className="flex flex-col bg-[#FFBE5C] w-full h-[10%] text-center justify-center items-center font-bold text-xl">
                        <h1>Select ingredients</h1>
                    </div>

                    {/* ingredients list card */}
                    <div className="flex flex-col w-full h-[80%] justify-around p-2">
                        {/* list card (left to right) */}
                        <div className="grid grid-cols-8 gap-2">
                            {ingredients.map((ingredient) => {
                                return (
                                    <IngredientCard key={ingredient.id}
                                        ingredient={ingredient}
                                        onClick={() => handleSelect(ingredient.name)}
                                        isSelected={selectedIngredients.includes(ingredient.name)} />
                                )
                            })}

                        </div>
                    </div>

                    {/* search recipe button */}
                    <div className="flex flex-col w-full h-[10%] justify-center items-center">
                        <button onClick={handleSearch} className="bg-[#89573A] text-white px-4 py-2 rounded-xs hover:bg-[#89573A] disabled:bg-gray-400" disabled={selectedIngredients.length === 0} >
                            Search Recipe
                        </button>
                    </div>
                </div>

                {/* right side */}
                <div className="bg-[#EEE8DF] w-full h-full border border-2 flex flex-col">

                    {/* Header */}
                    <div className="flex bg-[#FFBE5C] w-full h-[10%] text-center justify-center items-center font-bold text-xl">
                        <h1>AI Generated Recipe</h1>
                    </div>

                    {/* Recipe display */}
                    <div className="flex-1 min-h-0 overflow-y-auto p-3">
                        {Object.keys(AIrecipe).length === 0 ? (
                            <div className="h-full flex justify-center items-center">
                                <p className="text-gray-600">
                                    Click Generate Recipe to get a random recipe!
                                </p>
                               
                            </div>
                        ) : (
                            <div className="flex flex-col bg-[#FCE6C5] gap-4 p-4 rounded-xs border-2 border-[#78716C]">

                                {/* Recipe title */}
                                <h2 className="font-bold text-xl text-center">
                                    {AIrecipe.title}
                                </h2>

                                {/* Cooking time */}
                                <p className="font-semibold">
                                    Ready in: {AIrecipe.readyInMinutes} minutes
                                </p>

                                {/* Ingredients */}
                                <div>
                                    <h3 className="font-bold text-lg">Ingredients</h3>

                                    <ul className="list-disc pl-5">
                                        {AIrecipe.ingredients?.map((ingredient, index) => (
                                            <li key={index}>
                                                {ingredient.original}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Instructions */}
                                <div>
                                    <h3 className="font-bold text-lg">Instructions</h3>

                                    <ol className="list-decimal pl-5">
                                        {AIrecipe.instructions?.map((step, index) => (
                                            <li key={index}>
                                                {step.instruction}
                                            </li>
                                        ))}
                                    </ol>
                                </div>

                            </div>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-5 w-full h-[10%] justify-center items-center">
                        <button
                            onClick={fetchAIGenerateRecipe}
                            // disabled={loadingAI}
                            className="bg-[#89573A] text-white px-4 py-2 rounded-xs hover:bg-[#FFBE5C] hover:text-[#89573A]"
                        >
                            Generate Recipe
                        </button>

                        <button
                            onClick={handleClearAIRecipe}
                            disabled={Object.keys(AIrecipe).length === 0}
                            className="bg-[#89573A] text-white px-4 py-2 rounded-xs disabled:bg-gray-400 hover:bg-[#FFBE5C] hover:text-[#89573A]"
                        >
                            Clear
                        </button>

                        <button
                            onClick={handleSaveAIToFavorite}
                            // disabled={Object.keys(AIrecipe).length === 0}
                            className="bg-[#89573A] text-white px-4 py-2 rounded-xs disabled:bg-gray-400 hover:bg-[#FFBE5C] hover:text-[#89573A]"
                        >
                            Add to Favorite
                        </button>
                    </div>

                </div>
            </div>

            <div className=" flex flex-1 min-h-0 p-2 ">
                <div className="w-screen border border-2 border-[#89573A] h-full p-3">
                    <div className="grid grid-cols-7 gap-3 h-full">
                        {/* Recipe Card 1 */}
                        {recipes.map((recipe) => {
                            return (
                                <RecipeCard key={recipe.id} recipe={recipe} routeNameProp="recipes" />
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}