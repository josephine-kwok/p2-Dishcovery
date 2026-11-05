import { Link } from "react-router";

export default function RecipeCard({recipe, routeNameProp}) {
    return (
        <>
            <div className="flex flex-col bg-[#EEE8DF] p-3 rounded border-2 border-[#78716C] h-full">
                <img
                    src={recipe.image}
                    className="w-full h-32 object-cover rounded"
                />
                <h3 className="font-bold text-lg mt-2"></h3>
                <p className="text-sm mt-1 text-center">
                    {recipe.title}
                </p>
                {/* <p className="text-sm mt-2">⏱ 15 mins</p> */}
                <div className="flex flex-col gap-2 mt-auto">
                    <Link to={`/${routeNameProp}/${recipe.id}`} className="bg-[#89573A] text-white w-full py-2  rounded hover:bg-[#70452F] text-center" >
                        View Recipe
                    </Link>
                    
                </div>
            </div>
        </>
    )
}