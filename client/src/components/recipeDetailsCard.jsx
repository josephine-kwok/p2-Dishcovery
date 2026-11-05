import { Link } from "react-router";

export default function RecipeDetailsCard({ recipe, handleSaveToFavorite }) {
    return (
        <>
            {/* Recipe section */}
            <div className="bg-[#F5F6EA] min-h-screen flex flex-col">

                {/* Details section */}
                <div key={recipe.id} className="flex-1 flex flex-col justify-center items-center p-5">

                    <div className="grid grid-cols-3 bg-[#FCE6C5] gap-5 p-5 rounded-xs border-2 border-[#78716C] w-full max-w-6xl">

                        {/* Left: Recipe image */}
                        <div className="flex flex-col gap-5 justify-center items-center">
                            <img
                                src={recipe.image || recipe.imgUrl}
                                className="w-full h-64 object-cover rounded"
                            />
                            <button onClick={handleSaveToFavorite} className="bg-[#89573A] text-white w-[50%] py-2  rounded hover:bg-[#70452F]">
                                Save to favorites
                            </button>
                        </div>

                        {/* Middle: Ingredients */}
                        <div className="flex flex-col gap-3">
                            <h2 className="font-bold text-xl">Ingredients</h2>

                            <ul className="list-disc pl-6 space-y-2">
                                {(recipe.extendedIngredients || recipe.ingredients)?.map((ingredient, idx) => (
                                    <li key={ingredient.id || idx}>
                                        {ingredient.original}
                                    </li>
                                ))}
                            </ul>

                            <div className="gap-1">
                                <h2 className="font-bold text-xl">Ready In (minutes):</h2>
                                <span className="text-m">{recipe.readyInMinutes} minutes</span>
                            </div>
                        </div>

                        {/* Right: Instructions */}
                        <div className="flex flex-col gap-3">
                            <h2 className="font-bold text-xl">Instructions</h2>

                            <ol className="list-decimal pl-6 space-y-2">
                                {(recipe.analyzedInstructions?.[0]?.steps || recipe.instructions)?.map((step, idx) => (
                                    <li key={step.number || step.step || idx}>
                                        {step.instruction || step.step}
                                    </li>
                                ))}
                            </ol>
                        </div>

                    </div>

                    {/* Back to home */}
                    <Link to="/" className="bg-[#89573A] text-white px-4 py-2 rounded-xs mt-5">
                        Back to Home
                    </Link>

                </div>
            </div>

        </>
    )
}