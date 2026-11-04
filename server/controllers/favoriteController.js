const {User} = require("../models")

class FavoriteController {
    static async showFavoriteList(req, res, next){
        try {
            const data = await User.findAll()
            console.log(data);
            
            res.status(200).json({
                data
            })
        } catch (error) {
            console.log(error);
            
        }
    }

    static async addToFavorite(req, res, next){
        try {
            
        } catch (error) {
            
        }
    }

    static async favoriteItemDetail(req, res, next){
        try {
            
        } catch (error) {
            
        }
    }

    static async editAIFavorite(req, res, next){
        try {
            
        } catch (error) {
            
        }
    }

    static async deleteFavoriteItem(req, res, next){
        try {
            
        } catch (error) {
            
        }
    }


    
}

module.exports = FavoriteController