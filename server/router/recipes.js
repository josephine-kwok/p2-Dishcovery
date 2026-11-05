const express = require('express');
const RecipeController = require('../controllers/recipeController');

const router = express.Router();

router.get("/spoonacular/search", RecipeController.searchRecipe)
router.get("/spoonacular/detail/:id", RecipeController.getRecipeDetails)
router.post("/ai/generate", RecipeController.generateAIRecipe)


module.exports = router