import axios from "axios"
import { useState } from "react"
import { useParams } from "react-router"
import baseUrl from "../constant/baseUrl"
import RecipeDetailsCard from "../components/recipeDetailsCard"
import { useEffect } from "react"

export default function FavoriteRecipeDetails(){
    const {id } = useParams()
    const [recipe, setRecipe] = useState({})
    const [loading, setLoading] = useState(false)

    async function fetchRecipeDetailsById(){
        try {
            setLoading(true)

            const {data } = await axios.get(`${baseUrl}/api/favorites/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            setRecipe(data.data)
            
        } catch (error) {
            console.log(error);
            
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchRecipeDetailsById()
    },[])

    return (
        <>
            <RecipeDetailsCard recipe={recipe} routeNameProp="favorite"  />
        </>
    )
}