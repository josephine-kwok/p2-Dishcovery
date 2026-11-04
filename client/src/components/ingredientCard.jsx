
export default function IngredientCard({ingredient, onClick, isSelected}) {
    return (
        <>
            <button className="relative w-full h-20 rounded-xs border-2 border-[#78716C] overflow-hidden"
                    onClick={onClick}
            >
                <img
                    src={ingredient.imgUrl}
                    className="w-full h-full object-cover"
                />
                <span className={`absolute inset-0 flex justify-center items-center font-bold hover:text-black ${isSelected ? "text-[#47261D]" : "text-white"}`} >
                    {ingredient.name}
                </span>
            </button>

        </>
    )
}