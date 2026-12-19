
import { Link } from "react-router";

export default function RecipeCard({ recipe, routeNameProp }) {
    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EEE8DF] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Recipe Image */}
            <div className="overflow-hidden bg-[#F8F5F0]">
                <img
                    src={recipe.image || recipe.imgUrl}
                    alt={recipe.title}
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Recipe Information */}
            <div className="flex flex-1 flex-col p-4">

                <h3 className="mb-4 line-clamp-2 text-base font-bold leading-relaxed text-[#4A3428]">
                    {recipe.title}
                </h3>

                {/* View Recipe Button */}
                <div className="mt-auto">
                    <Link
                        to={`/${routeNameProp}/${recipe.id}`}
                        className="block w-full rounded-xl bg-[#89573A] px-4 py-3 text-center text-sm font-semibold text-white transition-all duration-200 hover:bg-[#70452F]"
                    >
                        View Recipe →
                    </Link>
                </div>

            </div>
        </div>
    );
}
