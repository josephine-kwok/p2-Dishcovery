const { User, FavoriteRecipe, Source } = require("../models")

class FavoriteController {
    static async showFavoriteList(req, res, next) {
        try {
            const data = await FavoriteRecipe.findAll({
                where: {
                    UserId: req.loginInfo.userId
                },
                include: {
                    model: Source
                }
            })

            res.status(200).json({
                data
            })
        } catch (error) {
            console.log(error);
            next(error)

        }
    }

    //
    static async addToFavorite(req, res, next) {
        try {
            const { title, imgUrl, ingredients, instructions, readyInMinutes, spoonacularRecipeId, SourceId } = req.body
            const newFavoriteItem = await FavoriteRecipe.create({
                title, imgUrl, ingredients, instructions, readyInMinutes, spoonacularRecipeId, SourceId, UserId: req.loginInfo.userId
            })
            res.status(201).json({
                message: "Recipe added to favorites"
            })
        } catch (error) {
            console.log(error);
            next(error)
        }
    }

    static async getFavoriteById(req, res, next) {
        try {
            const { id } = req.params
            const data = await FavoriteRecipe.findOne({
                where: {
                    id: id,
                    UserId: req.loginInfo.userId
                },
                include: {
                    model: Source
                }
            })

            if (!data) throw { name: "NotFound" }

            res.status(200).json({
                data
            })

        } catch (error) {
            console.log(error);
            next(error)
        }
    }

    static async editAIFavorite(req, res, next) {
        try {
            const { id } = req.params
            const { ingredients, instructions } = req.body

            // Find favorite belonging to the logged-in user
            const favoriteItemData = await FavoriteRecipe.findOne({
                where: {
                    id,
                    UserId: req.loginInfo.userId
                },
                include: {
                    model: Source
                }
            })
            // console.log(favorite);
            

            if (!favoriteItemData) {
                throw { name: "NotFound" }
            }

            // Only allow editing Gemini AI recipes
            if (favoriteItemData.Source?.name !== "geminiAI") {
                throw { name: "Forbidden" }
            }

            // Validate input
            if (!Array.isArray(ingredients) || !Array.isArray(instructions)) {
                throw {
                    name: "ValidationError",
                    message: "Ingredients and instructions must be arrays"
                }
            }

            if (ingredients.length === 0 || instructions.length === 0) {
                throw {
                    name: "ValidationError",
                    message: "Ingredients and instructions cannot be empty"
                }
            }

            // Update only ingredients and instructions
            await favoriteItemData.update({
                ingredients,
                instructions
            })

            res.status(200).json({
                message: "Recipe updated successfully",
                data: favoriteItemData
            })

        } catch (error) {
            next(error)
        }
    }

    static async deleteFavoriteItem(req, res, next) {
        try {
            const { id } = req.params;
            const data = await FavoriteRecipe.findByPk(id)

            if (!data) throw { name: "NotFound" }

            await data.destroy()

            res.status(200).json({
                message: `${data.title} success to delete`
            })
        } catch (error) {
            console.log(error);
            next(error)
        }
    }



}

module.exports = FavoriteController