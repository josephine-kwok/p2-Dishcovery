import { useState } from "react";
import IngredientCard from "../components/ingredientCard";
import ingredients from "../data/ingredients";
import axios from 'axios'
import baseUrl from "../constant/baseUrl";

export default function HomeRecipes() {
    const [selectedIngredients, setSelectedIngredients] = useState([])
    const [recipes, setRecipes] = useState([])
    const max_ingredients = 4

    // console.log(selectedIngredients);
    console.log(recipes);
    

    function handleSelect(ingredientName){
        if(selectedIngredients.includes(ingredientName)){
            setSelectedIngredients(
                selectedIngredients.filter(item => item !== ingredientName)
            )
        } else {
            if(selectedIngredients.length >= max_ingredients){
                return
            }
            setSelectedIngredients([...selectedIngredients, ingredientName])
        }
    }

    async function handleSearch(){
        try {
            const {data} = await axios.get(`${baseUrl}/api/recipes/spoonacular/search`, {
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
        }
    }
    
    return (
        <>
            <div className="flex flex-[1.4] min-h-0 gap-5 p-2">
                {/* left side */}
                <div className="bg-blue-400 w-full h-full border border-2">
                    {/* select ingredient text */}
                    <div className="flex flex-col bg-yellow-400 w-full h-[10%] text-center justify-center items-center font-bold text-xl">
                        <h1>Select ingredients</h1>
                    </div>

                    {/* ingredients list card */}
                    <div className="flex flex-col bg-pink-400 w-full h-[80%] justify-around p-2">
                        {/* list card (left to right) */}
                        <div className="grid grid-cols-8 gap-2">
                            {ingredients.map((ingredient) => {
                                return (
                                    <IngredientCard key={ingredient.id} 
                                                    ingredient={ingredient} 
                                                    onClick={() => handleSelect(ingredient.name)}
                                                    isSelected={selectedIngredients.includes(ingredient.name)}/>
                                )
                            })}
        
                        </div>
                    </div>
                    
                    {/* search recipe button */}
                    <div className="flex flex-col bg-purple-400 w-full h-[10%] justify-center items-center">
                        <button onClick={handleSearch} className="bg-[#89573A] text-white px-4 py-2 rounded-xs hover:bg-[#89573A] disabled:bg-gray-400" disabled={selectedIngredients.length === 0} >
                            Search Recipe
                        </button>
                    </div>
                </div>

                {/* right side */}
                <div className="bg-red-400 w-full h-full border border-2">
                    {/* select ingredient text */}
                    <div className="flex flex-col bg-yellow-400 w-full h-[10%] text-center justify-center items-center font-bold text-xl">
                        <h1>Describe your ingredients</h1>
                    </div>
                    <textarea
                        className="mt-4 w-full h-[75%] p-3 rounded-lg border-2 border-[#78716C] resize-none focus:outline-none focus:border-[#89573A]"
                        placeholder="E.g. I have chicken, carrots, potatoes and onions..."
                        defaultValue={""}
                    />
                    {/* search recipe button */}
                    <div className="flex flex-col bg-purple-400 w-full h-[10%] justify-center items-center">
                        <button className="bg-[#89573A] text-white px-4 py-2 rounded-xs">
                            Generate Recipe
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex flex-1 min-h-0 p-2">
                <div className="w-screen bg-blue-400 h-full p-3">
                    <div className="grid grid-cols-7 gap-3 h-full">
                        {/* Recipe Card 1 */}
                        <div className="flex flex-col bg-[#EEE8DF] p-3 rounded border-2 border-[#78716C] h-full">
                            <img
                                src="https://www.eatingwell.com/thmb/wUP-REg_TanrtlPSIRKeYLlT-PA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/EWL-Chopped-Greek-Salad-Chicken-1x1-086-09a1b3a5b6d343099fea5a60358dfa76.jpg"
                                className="w-full h-32 object-cover rounded"
                            />
                            <h3 className="font-bold text-lg mt-2"></h3>
                            <p className="text-sm mt-1">
                                Fresh vegetables with delicious dressing.
                            </p>
                            <p className="text-sm mt-2">⏱ 15 mins | 2 servings</p>
                            <button className="bg-[#89573A] text-white w-full py-2 mt-auto rounded hover:bg-[#70452F]">
                                View Recipe
                            </button>
                        </div>

                        {/* Recipe Card 2 */}
                        <div className="bg-[#EEE8DF] p-3 rounded border-2 border-[#78716C] h-full">
                            {/* Recipe content */}
                        </div>
                        {/* Recipe Card 3 */}
                        <div className="bg-[#EEE8DF] p-3 rounded border-2 border-[#78716C] h-full">
                            {/* Recipe content */}
                        </div>
                        {/* Recipe Card 4 */}
                        <div className="bg-[#EEE8DF] p-3 rounded border-2 border-[#78716C] h-full">
                            {/* Recipe content */}
                        </div>
                        {/* Recipe Card 5 */}
                        <div className="bg-[#EEE8DF] p-3 rounded border-2 border-[#78716C] h-full">
                            {/* Recipe content */}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}