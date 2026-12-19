
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";

export default function EditFavoriteRecipe() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [recipe, setRecipe] = useState({});
    const [ingredients, setIngredients] = useState("");
    const [instructions, setInstructions] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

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

    // Fetch existing recipe
    async function fetchRecipe() {
        try {
            setFetching(true);

            const { data } = await axios.get(
                `${baseUrl}/api/favorites/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            const recipeData = data.data;

            if (recipeData.Source?.name !== "geminiAI") {
                navigate("/favorite");
                return;
            }

            setRecipe(recipeData);

            // Convert ingredient array into text
            setIngredients(
                (recipeData.ingredients || [])
                    .map(item => item.original || item.name || item)
                    .join("\n")
            );

            // Convert instruction array into text
            setInstructions(
                (recipeData.instructions || [])
                    .map(item => item.instruction || item.step || item)
                    .join("\n")
            );

        } catch (error) {
            console.log(error.response?.data || error.message);

            showToast(
                error.response?.data?.message || "Failed to load recipe."
            );
        } finally {
            setFetching(false);
        }
    }

    useEffect(() => {
        fetchRecipe();
    }, [id]);

    // Update ingredients and instructions
    async function handleUpdate(e) {
        e.preventDefault();

        try {
            setLoading(true);

            const updatedIngredients = ingredients
                .split("\n")
                .filter(item => item.trim() !== "")
                .map(item => ({
                    original: item.trim(),
                }));

            const updatedInstructions = instructions
                .split("\n")
                .filter(item => item.trim() !== "")
                .map((item, index) => ({
                    step: index + 1,
                    instruction: item.trim(),
                }));

            await axios.put(
                `${baseUrl}/api/favorites/edit/${id}`,
                {
                    ingredients: updatedIngredients,
                    instructions: updatedInstructions,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            showToast("Recipe updated successfully!", true);
            navigate("/favorite");

        } catch (error) {
            console.log(error.response?.data || error.message);

            showToast(
                error.response?.data?.message || "Failed to update recipe."
            );

        } finally {
            setLoading(false);
        }
    }

    if (fetching) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F8F5F0]">
                <p className="text-lg font-semibold text-[#89573A]">
                    Loading recipe...
                </p>
            </div>
        );
    }

    if (!recipe.title) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F5F0] p-5">
                <h2 className="text-2xl font-bold text-[#4A3428]">
                    Recipe not found
                </h2>

                <Link
                    to="/favorite"
                    className="mt-5 rounded-xl bg-[#89573A] px-6 py-3 font-semibold text-white hover:bg-[#70452F]"
                >
                    Back to Favorites
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8F5F0] px-4 py-10 sm:px-6">

            <div className="mx-auto max-w-3xl">

                {/* Page Heading */}
                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#89573A]">
                        Dishcovery
                    </p>

                    <h1 className="text-3xl font-bold text-[#4A3428] sm:text-4xl">
                        Edit Your Recipe
                    </h1>

                    <p className="mt-2 text-sm text-[#89573A]">
                        Make changes to your AI-generated recipe.
                    </p>
                </div>

                {/* Edit Form */}
                <form
                    onSubmit={handleUpdate}
                    className="overflow-hidden rounded-2xl border border-[#EEE8DF] bg-white shadow-sm"
                >

                    {/* Recipe Header */}
                    <div className="border-b border-[#EEE8DF] bg-[#FCE6C5] p-5 sm:p-8">
                        <span className="mb-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-[#89573A]">
                            AI GENERATED RECIPE
                        </span>

                        <h2 className="text-2xl font-bold text-[#4A3428]">
                            {recipe.title}
                        </h2>

                        <p className="mt-2 text-sm text-[#89573A]">
                            Edit your ingredients and cooking instructions below.
                        </p>
                    </div>

                    <div className="space-y-8 p-5 sm:p-8">

                        {/* Ingredients */}
                        <div>
                            <div className="mb-3">
                                <h3 className="text-lg font-bold text-[#4A3428]">
                                    Ingredients
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    Enter one ingredient per line.
                                </p>
                            </div>

                            <textarea
                                value={ingredients}
                                onChange={(e) => setIngredients(e.target.value)}
                                rows={8}
                                required
                                className="w-full resize-y rounded-xl border border-[#E5D5C5] bg-[#F8F5F0] p-4 text-sm leading-7 text-[#4A3428] outline-none transition-all placeholder:text-gray-400 focus:border-[#89573A] focus:ring-2 focus:ring-[#89573A]/20"
                                placeholder={"Example:\n2 chicken breasts\n1 cup of milk\n2 cloves of garlic"}
                            />
                        </div>

                        {/* Instructions */}
                        <div>
                            <div className="mb-3">
                                <h3 className="text-lg font-bold text-[#4A3428]">
                                    Instructions
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    Enter one cooking step per line.
                                </p>
                            </div>

                            <textarea
                                value={instructions}
                                onChange={(e) => setInstructions(e.target.value)}
                                rows={10}
                                required
                                className="w-full resize-y rounded-xl border border-[#E5D5C5] bg-[#F8F5F0] p-4 text-sm leading-7 text-[#4A3428] outline-none transition-all placeholder:text-gray-400 focus:border-[#89573A] focus:ring-2 focus:ring-[#89573A]/20"
                                placeholder={"Example:\nWash and prepare the ingredients.\nHeat a pan over medium heat.\nAdd the ingredients and cook until ready."}
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col-reverse gap-3 border-t border-[#EEE8DF] pt-6 sm:flex-row sm:justify-end">

                            <button
                                type="button"
                                onClick={() => navigate("/favorite")}
                                disabled={loading}
                                className="rounded-xl border border-[#89573A] px-6 py-3 font-semibold text-[#89573A] transition-all duration-200 hover:bg-[#FCE6C5] disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-xl bg-[#89573A] px-6 py-3 font-semibold text-white transition-all duration-200 hover:bg-[#70452F] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Updating..." : "Update Recipe"}
                            </button>

                        </div>

                    </div>
                </form>

            </div>
        </div>
    );
}
