const express = require('express');
const FavoriteController = require('../controllers/favoriteController');
const router = express.Router();

router.get("/", FavoriteController.showFavoriteList)
router.put("/edit/:id", FavoriteController.editAIFavorite)

router.get("/:id", FavoriteController.getFavoriteById)

router.post("/", FavoriteController.addToFavorite)

router.delete("/:id", FavoriteController.deleteFavoriteItem)


module.exports = router