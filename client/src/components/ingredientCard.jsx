
export default function IngredientCard({ingredient, onClick, isSelected}) {
    return (
        <>
            <button className="relative w-full h-20 rounded-lg border-2 border-[#78716C] overflow-hidden"
                    onClick={onClick}
            >
                <img
                    src={ingredient.imgUrl}
                    className="w-full h-full object-cover"
                />
                <span className={`absolute inset-0 flex justify-center items-center font-bold hover:text-black ${isSelected ? "bg-gray-200 border-gray-300 text-gray-700 opacity-50 grayscale cursor-not-allowed" : "text-black"}`} >
                    {ingredient.name}
                </span>
            </button>

        </>
    )
}