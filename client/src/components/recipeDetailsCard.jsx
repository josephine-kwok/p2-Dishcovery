
import { Link } from "react-router";

export default function RecipeDetailsCard({
    recipe,
    handleSaveToFavorite,
    routeNameProp,
    isFavorite = false,
    saving = false,
}) {
    const ingredients =
        recipe.extendedIngredients || recipe.ingredients || [];

    const instructions =
        recipe.analyzedInstructions?.[0]?.steps ||
        recipe.instructions ||
        [];

    const backPath =
        routeNameProp === "favorite" ? "/favorite" : "/";

    return (
        <div className="min-h-screen bg-[#F8F5F0]">
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">

                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#89573A]">
                        Dishcovery
                    </p>

                    <h1 className="text-3xl font-bold text-[#4A3428] sm:text-4xl">
                        Recipe Details
                    </h1>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#EEE8DF] bg-white shadow-sm">

                    <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-2">

                        {/* Recipe Image */}
                        <div className="flex flex-col gap-5">
                            <div className="overflow-hidden rounded-xl bg-[#F8F5F0]">
                                <img
                                    src={recipe.image || recipe.imgUrl}
                                    alt={recipe.title || "Recipe"}
                                    className="h-64 w-full object-cover sm:h-80"
                                />
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-[#4A3428]">
                                    {recipe.title}
                                </h2>

                                <span className="mt-4 inline-block rounded-full bg-[#FCE6C5] px-4 py-2 text-sm font-semibold text-[#89573A]">
                                    ⏱ {recipe.readyInMinutes || "-"} minutes
                                </span>
                            </div>

                            {/* Save Button */}
                            {handleSaveToFavorite && (
                                <button
                                    onClick={handleSaveToFavorite}
                                    disabled={isFavorite || saving}
                                    className={`w-full rounded-xl px-5 py-3 font-semibold transition-all duration-200 ${
                                        isFavorite
                                            ? "cursor-not-allowed bg-gray-200 text-gray-500"
                                            : "bg-[#89573A] text-white hover:bg-[#70452F] disabled:cursor-not-allowed disabled:opacity-60"
                                    }`}
                                >
                                    {saving
                                        ? "Saving..."
                                        : isFavorite
                                            ? "✓ Already in Favorites"
                                            : "♡ Save to Favorites"}
                                </button>
                            )}
                        </div>

                        {/* Ingredients */}
                        <div className="rounded-xl bg-[#F8F5F0] p-5 sm:p-6">
                            <h2 className="mb-5 text-xl font-bold text-[#4A3428]">
                                Ingredients
                            </h2>

                            <ul className="space-y-3">
                                {ingredients.map((ingredient, idx) => (
                                    <li
                                        key={ingredient.id || idx}
                                        className="flex items-start gap-3 text-sm leading-relaxed text-[#4A3428]"
                                    >
                                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFBE5C] text-xs font-bold">
                                            ✓
                                        </span>

                                        {ingredient.original ||
                                            ingredient.name ||
                                            ingredient}
                                    </li>
                                ))}
                            </ul>

                            {ingredients.length === 0 && (
                                <p className="text-sm text-gray-500">
                                    No ingredients available.
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="mx-5 border-t border-[#EEE8DF] sm:mx-8" />

                    {/* Instructions */}
                    <div className="p-5 sm:p-8">
                        <h2 className="mb-6 text-xl font-bold text-[#4A3428]">
                            Instructions
                        </h2>

                        <ol className="space-y-5">
                            {instructions.map((step, idx) => (
                                <li
                                    key={step.number || idx}
                                    className="flex items-start gap-4"
                                >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCE6C5] font-bold text-[#89573A]">
                                        {step.number || idx + 1}
                                    </span>

                                    <p className="pt-1 text-sm leading-7 text-[#4A3428]">
                                        {step.instruction}
                                    </p>
                                </li>
                            ))}
                        </ol>

                        {instructions.length === 0 && (
                            <p className="text-sm text-gray-500">
                                No instructions available.
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-8">
                    <Link
                        to={backPath}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#89573A] px-6 py-3 font-semibold text-white transition-all hover:bg-[#70452F]"
                    >
                        ← Back
                    </Link>
                </div>
            </div>
        </div>
    );
}
