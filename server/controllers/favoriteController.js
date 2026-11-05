const {User, FavoriteRecipe, Source} = require("../models")

class FavoriteController {
    static async showFavoriteList(req, res, next){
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
    static async addToFavorite(req, res, next){
        try {
            const { title, imgUrl, ingredients, instructions, readyInMinutes, spoonacularRecipeId, SourceId} = req.body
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

    static async getFavoriteById(req, res, next){
        
        
        try {
            const {id} = req.params
            const data = await FavoriteRecipe.findOne({
                where: {
                    id: id,
                    UserId: req.loginInfo.userId
                },
                include: {
                    model: Source
                }
        })

        if(!data) throw {name: "NotFound"}
        
        res.status(200).json({
            data
        })
            
        } catch (error) {
            console.log(error);
            next(error)
            
        }
    }

    static async editAIFavorite(req, res, next){
        try {
            
        } catch (error) {
            
        }
    }

    static async deleteFavoriteItem(req, res, next){
        try {
            const {id} = req.params; 
            const data = await FavoriteRecipe.findByPk(id)

            if(!data) throw {name: "NotFound"}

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