
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import baseUrl from "../constant/baseUrl";
import RecipeDetailsCard from "../components/recipeDetailsCard";
import Toastify from "toastify-js";

export default function FavoriteRecipeDetails() {
    const { id } = useParams();

    const [recipe, setRecipe] = useState({});
    const [loading, setLoading] = useState(true);

    async function fetchRecipeDetailsById() {
        try {
            setLoading(true);

            const { data } = await axios.get(
                `${baseUrl}/api/favorites/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );
            console.log(data);
            

            setRecipe(data.data);

        } catch (error) {
            console.log(error);

            Toastify({
                text:
                    error.response?.data?.message ||
                    "Unable to fetch recipe details.",
                duration: 3000,
                close: true,
                gravity: "bottom",
                position: "right",
                stopOnFocus: true,
                style: {
                    background: "linear-gradient(to right, #6C0808, #FF6B6B)",
                },
            }).showToast();

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchRecipeDetailsById();
    }, [id]);

    return (
        <div className="min-h-screen bg-[#F8F5F0] px-4 py-8 sm:px-6 lg:px-12">

            <div className="mx-auto max-w-7xl space-y-8">

                {/* BACK BUTTON */}
                <Link
                    to="/favorite"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#89573A] transition hover:text-[#B77B4D]"
                >
                    ← Back to Favorites
                </Link>

                {/* PAGE HEADER */}
                <div className="space-y-2">
                    <p className="text-sm font-semibold uppercase tracking-widest text-[#B77B4D]">
                        Your Personal Collection
                    </p>

                    <h1 className="text-3xl font-bold text-[#4A3428] sm:text-4xl">
                        Recipe Details
                    </h1>

                    <p className="text-sm text-[#8B8178]">
                        Everything you need to prepare your favorite meal.
                    </p>
                </div>

                {/* LOADING STATE */}
                {loading ? (

                    <div className="flex min-h-80 flex-col items-center justify-center gap-4">

                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#FCE6C5] border-t-[#89573A]" />

                        <p className="text-sm font-medium text-[#89573A]">
                            Loading recipe details...
                        </p>

                    </div>

                ) : !recipe.id ? (

                    /* ERROR / EMPTY STATE */
                    <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8C8B8] bg-white px-5 text-center">

                        <div className="mb-4 text-5xl">
                            🍽️
                        </div>

                        <h2 className="text-xl font-bold text-[#4A3428]">
                            Recipe Not Found
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            We couldn't find this recipe in your collection.
                        </p>

                        <Link
                            to="/favorite"
                            className="mt-6 rounded-xl bg-[#89573A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#70432C]"
                        >
                            Back to Favorites
                        </Link>

                    </div>

                ) : (

                    /* RECIPE DETAILS */
                    <div className="overflow-hidden rounded-2xl border border-[#E9DED1] bg-white shadow-sm">

                        <div className="bg-[#FCE6C5] px-5 py-5 sm:px-8">
                            <h2 className="text-xl font-bold text-[#89573A]">
                                {recipe.title}
                            </h2>

                            <p className="mt-1 text-sm text-[#785B48]">
                                Your saved recipe
                            </p>
                        </div>

                        <div className="p-4 sm:p-8">
                            <RecipeDetailsCard
                                recipe={recipe}
                                routeNameProp="favorite"
                            />
                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}
