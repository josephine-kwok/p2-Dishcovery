import { useParams } from "react-router"
import axios from 'axios'
import baseUrl from "../constant/baseUrl";
import { useEffect, useState } from "react";
import RecipeDetailsCard from "../components/recipeDetailsCard";

export default function RecipeDetails(){
    const {id} = useParams()
    const [recipe, setRecipe] = useState({})
    console.log(recipe);
    

    async function fetchRecipeDetails(){
        try {
            const {data} = await axios.get(`${baseUrl}/api/recipes/spoonacular/detail/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            setRecipe(data)
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(() => {
        fetchRecipeDetails()
    }, [])

    return (
        <>
            <RecipeDetailsCard recipe={recipe} />
        </>
    )
}