const axios = require('axios')

class RecipeController {
    static async searchRecipe(req, res, next) {
        try {
            const { ingredients } = req.query

            if (!ingredients) throw { name: "InputMissing" }

            const ingredientList = ingredients.split(",") // only for checking the length of the array

            if (ingredientList.length > 4) {
                throw {
                    name: "ValidationError",
                    message: "You can only select up to 4 ingredients"
                }
            }

            const { data } = await axios.get("https://api.spoonacular.com/recipes/findByIngredients",
                {
                    params: {
                        apiKey: process.env.SPOONACULAR_API_KEY,
                        ingredients: ingredients,
                        number: 6,
                        ranking: 1
                    }
                }
            )
            
            res.status(200).json(data)
            

        } catch (error) {
            console.log(error);
            next(error)
        }
    }

    static async getRecipeDetails(req, res, next) {
        try {
            const {id} = req.params
            const {data} = await axios.get(`https://api.spoonacular.com/recipes/${id}/information`, {
                params: {
                    apiKey: process.env.SPOONACULAR_API_KEY
                }
            })
            res.status(200).json(data)

        } catch (error) {
            next(error)
            console.log(error);
            
        }
    }

    static async generateAIRecipe(req, res, next) {
        try {

        } catch (error) {

        }
    }
}

module.exports = RecipeController

/**
{
    id: 715399,
    title: 'Master List of over 50 Grilling',
    image: 'https://img.spoonacular.com/recipes/715399-312x231.jpg',
    imageType: 'jpg',
    usedIngredientCount: 4,
    missedIngredientCount: 11,
    missedIngredients: [
      [Object], [Object],
      [Object], [Object],
      [Object], [Object],
      [Object], [Object],
      [Object], [Object],
      [Object]
    ],
    usedIngredients: [ [Object], [Object], [Object], [Object] ],
    unusedIngredients: [ [Object] ],
    likes: 2806
  },
 */