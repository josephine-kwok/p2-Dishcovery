
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";

export default function Favorite() {
    const [favList, setFavList] = useState([]);
    const [loading, setLoading] = useState(true);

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

    // Fetch favorite recipes
    async function fetchFavList() {
        try {
            setLoading(true);

            const { data } = await axios.get(
                `${baseUrl}/api/favorites/`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            setFavList(data.data);

        } catch (error) {
            console.log(error);
            showToast(
                error.response?.data?.message ||
                "Unable to fetch favorite recipes."
            );
        } finally {
            setLoading(false);
        }
    }

    // Delete favorite recipe
    async function handleDelete(id) {
        try {
            await axios.delete(
                `${baseUrl}/api/favorites/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`,
                    },
                }
            );

            setFavList((prev) =>
                prev.filter((fav) => fav.id !== id)
            );

            showToast("Recipe removed from favorites!", true);

        } catch (error) {
            console.log(error);
            showToast(
                error.response?.data?.message ||
                "Unable to delete recipe."
            );
        }
    }

    useEffect(() => {
        fetchFavList();
    }, []);

    return (
        <div className="min-h-screen bg-[#F8F5F0] px-4 py-8 sm:px-6 lg:px-12">

            <div className="mx-auto max-w-7xl space-y-10">

                {/* HERO SECTION */}
                <section className="relative overflow-hidden rounded-3xl bg-[#89573A] px-6 py-10 text-white sm:px-12 sm:py-14">

                    <div className="relative z-10 max-w-2xl space-y-4">

                        <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
                            Your Personal Collection
                        </span>

                        <h1 className="text-3xl font-bold sm:text-5xl">
                            Your Favorite
                            <span className="block text-[#FFBE5C]">
                                Recipes ♡
                            </span>
                        </h1>

                        <p className="max-w-lg text-sm leading-relaxed text-[#FCE6C5] sm:text-base">
                            All your favorite recipes in one place.
                            Save delicious ideas and come back whenever
                            you're ready to cook!
                        </p>

                    </div>

                    <div className="pointer-events-none absolute -right-10 -top-16 hidden h-72 w-72 rounded-full border-[35px] border-white/10 lg:block" />

                    <div className="pointer-events-none absolute -bottom-32 right-32 hidden h-64 w-64 rounded-full bg-[#FFBE5C]/10 lg:block" />

                </section>


                {/* FAVORITE HEADER */}
                <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

                    <div className="space-y-2">

                        <p className="text-sm font-semibold uppercase tracking-widest text-[#B77B4D]">
                            Recipe Collection
                        </p>

                        <h2 className="text-2xl font-bold text-[#4A3428] sm:text-3xl">
                            Saved Recipes
                        </h2>

                        <p className="text-sm text-[#8B8178]">
                            Keep all your cooking inspiration together.
                        </p>

                    </div>

                    <div className="flex w-fit items-center gap-3 rounded-xl bg-[#FCE6C5] px-5 py-3">

                        <span className="text-2xl">♡</span>

                        <div>
                            <p className="text-xl font-bold text-[#89573A]">
                                {favList.length}
                            </p>

                            <p className="text-xs font-medium text-[#89573A]">
                                Saved Recipes
                            </p>
                        </div>

                    </div>

                </section>


                {/* LOADING STATE */}
                {loading ? (

                    <div className="flex min-h-64 flex-col items-center justify-center gap-4">

                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#FCE6C5] border-t-[#89573A]" />

                        <p className="text-sm font-medium text-[#89573A]">
                            Loading your favorite recipes...
                        </p>

                    </div>

                ) : favList.length === 0 ? (

                    /* EMPTY STATE */
                    <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8C8B8] bg-white px-5 py-12 text-center">

                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FCE6C5] text-4xl">
                            ♡
                        </div>

                        <h3 className="text-xl font-bold text-[#4A3428]">
                            No Favorite Recipes Yet
                        </h3>

                        <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-500">
                            You haven't saved any recipes yet.
                            Explore delicious recipes and add them
                            to your favorites!
                        </p>

                        <Link
                            to="/"
                            className="mt-6 rounded-xl bg-[#89573A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#70432C]"
                        >
                            Discover Recipes →
                        </Link>

                    </div>

                ) : (

                    /* RECIPE CARDS */
                    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {favList.map((fav) => (

                            <div
                                key={fav.id}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E9DED1] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >

                                {/* RECIPE IMAGE */}
                                <div className="relative h-52 overflow-hidden bg-[#EEE8DF]">

                                    <img
                                        src={fav.imgUrl}
                                        alt={fav.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {/* SOURCE BADGE */}
                                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#89573A] shadow-sm">
                                        {fav.Source?.name === "geminiAI"
                                            ? "✨ AI Generated"
                                            : "🍽️ Spoonacular"}
                                    </span>

                                </div>


                                {/* RECIPE INFORMATION */}
                                <div className="flex flex-1 flex-col p-5">

                                    <h3 className="line-clamp-2 min-h-12 text-lg font-bold leading-snug text-[#4A3428]">
                                        {fav.title}
                                    </h3>

                                    <p className="mt-2 text-xs text-[#A08E7D]">
                                        Source: {fav.Source?.name || "Unknown"}
                                    </p>


                                    {/* ACTION BUTTONS */}
                                    <div className="mt-auto flex flex-col gap-2 pt-5">

                                        <Link
                                            to={`/favorite/${fav.id}`}
                                            className="rounded-xl bg-[#89573A] py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#70432C]"
                                        >
                                            View Recipe →
                                        </Link>

                                        {fav.Source?.name === "geminiAI" && (

                                            <Link
                                                to={`/favorite/edit/${fav.id}`}
                                                className="rounded-xl border border-[#89573A] py-2.5 text-center text-sm font-semibold text-[#89573A] transition hover:bg-[#FCE6C5]"
                                            >
                                                Edit Recipe
                                            </Link>

                                        )}

                                        <button
                                            onClick={() => handleDelete(fav.id)}
                                            className="rounded-xl border border-red-200 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                                        >
                                            Remove Favorite
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </section>

                )}

            </div>

        </div>
    );
}
