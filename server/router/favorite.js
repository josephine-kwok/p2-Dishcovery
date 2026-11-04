const express = require('express');
const FavoriteController = require('../controllers/favoriteController');
const router = express.Router();

router.get("/", FavoriteController.showFavoriteList)
router.get("/:id", FavoriteController.favoriteItemDetail)
router.post("/", FavoriteController.addToFavorite)
router.patch("/:id", FavoriteController.editAIFavorite)
router.delete("/:id", FavoriteController.deleteFavoriteItem)


module.exports = router