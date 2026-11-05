import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import baseUrl from "../constant/baseUrl"
import Toastify from 'toastify-js'

export default function EditFavoriteRecipe() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [recipe, setRecipe] = useState({})
    const [ingredients, setIngredients] = useState("")
    const [instructions, setInstructions] = useState("")
    const [loading, setLoading] = useState(false)

    // Fetch existing recipe
    async function fetchRecipe() {
        try {
            const { data } = await axios.get(`${baseUrl}/api/favorites/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`
                    }
                }
            )

            const recipeData = data.data

            if (recipeData.Source?.name !== "geminiAI") {
                navigate("/favorite")
                return
            }

            setRecipe(recipeData)

            // Convert ingredient array into text
            setIngredients(
                recipeData.ingredients.map(item => item.original).join("\n")
            )

            // Convert instruction array into text
            setInstructions(
                recipeData.instructions.map(item => item.instruction).join("\n")
            )

        } catch (error) {
            console.log(error.response?.data || error.message)
            Toastify({
                text: error.reponse.data.message,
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
        fetchRecipe()
    }, [])

    // Update ingredients and instructions
    async function handleUpdate(e) {
        e.preventDefault()
        try {
            setLoading(true)

            const updatedIngredients = ingredients
                .split("\n")
                .filter(item => item.trim() !== "")
                .map(item => ({
                    original: item.trim()
                }))

            const updatedInstructions = instructions
                .split("\n")
                .filter(item => item.trim() !== "")
                .map((item, index) => ({
                    step: index + 1,
                    instruction: item.trim()
                }))

            await axios.put(`${baseUrl}/api/favorites/edit/${id}`, {
                    ingredients: updatedIngredients,
                    instructions: updatedInstructions
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`
                    }
                }
            )

            navigate(`/favorite`)

        } catch (error) {
            console.log(error.response?.data || error.message)
            Toastify({
                text: error.reponse.data.message,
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
            setLoading(false)
        }
    }

    return (
        <div className="bg-[#F5F6EA] h-full p-5">
            <form
                onSubmit={handleUpdate}
                className="flex flex-col gap-5 max-w-3xl mx-auto bg-[#FCE6C5] p-5 border-2 border-[#78716C] rounded"
            >
                <h2 className="text-xl font-bold text-center">Edit AI Recipe</h2>

                <h3 className="font-bold">{recipe.title}</h3>

                {/* Ingredients */}
                <div className="flex flex-col gap-2">
                    <label className="font-bold">Ingredients</label>

                    <textarea
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                        rows={8}
                        className="border border-[#78716C] p-3 rounded"
                        placeholder="Enter one ingredient per line"
                    />
                </div>

                {/* Instructions */}
                <div className="flex flex-col gap-2">
                    <label className="font-bold">Instructions</label>

                    <textarea
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        rows={10}
                        className="border border-[#78716C] p-3 rounded"
                        placeholder="Enter one instruction per line"
                    />
                </div>

                <div className="flex gap-3 justify-center">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#89573A] text-white px-5 py-2 rounded hover:bg-[#FFBE5C] hover:text-[#89573A]"
                    >
                        Update recipe
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate(`/favorite`)}
                        className="border border-[#89573A] px-5 py-2 rounded"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    )
}