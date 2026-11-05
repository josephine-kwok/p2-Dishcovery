import axios from "axios"
import { useState } from "react"
import { useParams } from "react-router"
import baseUrl from "../constant/baseUrl"
import RecipeDetailsCard from "../components/recipeDetailsCard"
import { useEffect } from "react"
import Toastify from 'toastify-js'

export default function FavoriteRecipeDetails() {
    const { id } = useParams()
    const [recipe, setRecipe] = useState({})
    const [loading, setLoading] = useState(false)

    async function fetchRecipeDetailsById() {
        try {
            setLoading(true)

            const { data } = await axios.get(`${baseUrl}/api/favorites/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.token}`
                }
            })
            setRecipe(data.data)

        } catch (error) {
            console.log(error);
            Toastify({
                text: error.response.data.message,
                duration: 3000,
                destination: "https://github.com/apvarun/toastify-js",
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "linear-gradient(to right, #6C0808, #FF6B6B)",
                },
                onClick: function () { } // Callback after click

            }).showToast();

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchRecipeDetailsById()
    }, [])

    return (
        <>
            <RecipeDetailsCard recipe={recipe} routeNameProp="favorite" />
        </>
    )
}