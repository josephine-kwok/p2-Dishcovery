const axios = require('axios')
const {FavoriteRecipe} = require('../models')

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
            const { id } = req.params
            const { data } = await axios.get(`https://api.spoonacular.com/recipes/${id}/information`, {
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

            const { GoogleGenAI } = require("@google/genai");

            const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

            const interaction = await ai.interactions.create({
                model: "gemini-3.1-flash-lite",
                input: `Generate one random, simple, and easy-to-cook recipe. Requirements:
                        - Create an unique dish from any cuisine.
                        - Use only 3 to 5 main ingredients.
                        - Choose common and affordable ingredients that are easy to find.
                        - Avoid complicated ingredients or cooking techniques.
                        - The recipe should be suitable for beginners.
                        - Instructions should be short and easy to understand.
                        - Provide only 3 to 5 instruction steps.
                        - Each instruction should be one short sentence.
                        - Do not include unnecessary explanations.

                            Return JSON with this exact structure:

                            {
                                "title": "Recipe name",
                                "ingredients": [
                                    { "original": "200g chicken breast" },
                                    { "original": "2 cloves garlic" }
                                ],
                                "instructions": [
                                    {
                                        "step": 1,
                                        "instruction": "Cut chicken into small pieces."
                                    }
                                ],
                                "readyInMinutes": 20
                            }
                        `,
            });

            const aiRandomRecipe = JSON.parse(interaction.output_text.replace(/```json/g, "").replace(/```/g, "").trim())

            console.log(aiRandomRecipe);
            res.status(200).json({
                data: aiRandomRecipe
            })
        } catch (error) {
            console.log(error);
            next(error)

        }
    }

    static async addAIToFavorite(req, res, next) {
        try {
            const { title, imgUrl, ingredients, instructions, readyInMinutes, SourceId } = req.body
            const newFavoriteItem = await FavoriteRecipe.create({
                title, imgUrl, ingredients, instructions, readyInMinutes, spoonacularRecipeId: null , SourceId, UserId: req.loginInfo.userId
            })
            res.status(201).json({
                message: "Recipe added to favorites"
            })
        } catch (error) {
            console.log(error);
            next(error)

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