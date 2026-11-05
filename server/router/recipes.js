const express = require('express');
const RecipeController = require('../controllers/recipeController');

const router = express.Router();

router.get("/spoonacular/search", RecipeController.searchRecipe)
router.get("/spoonacular/detail/:id", RecipeController.getRecipeDetails)
router.get("/ai/generate", RecipeController.generateAIRecipe)
router.post("/addAIToFavorite", RecipeController.addAIToFavorite)


module.exports = router