const express = require('express');
const router = express.Router();

const authRouter = require("./auth")
const recipeRouter = require("./recipes")
const favoriteRouter = require("./favorite");

const errorHandler = require('../middlewares/errorHandler');
const authentication = require('../middlewares/authentication');

router.use("/api/auth", authRouter)
router.use(authentication)
router.use("/api/recipes", recipeRouter)
router.use("/api/favorites", favoriteRouter)

router.use(errorHandler)

module.exports = router