'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class FavoriteRecipe extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      FavoriteRecipe.belongsTo(models.User, {foreignKey: "UserId"})
      FavoriteRecipe.belongsTo(models.Source, {foreignKey: "SourceId"})
    }
  }
  FavoriteRecipe.init({
    title: DataTypes.STRING,
    imgUrl: DataTypes.STRING,
    ingredients: DataTypes.JSONB,
    instructions: DataTypes.JSONB,
    readyInMinutes: DataTypes.INTEGER,
    spoonacularRecipeId: DataTypes.INTEGER,
    UserId: DataTypes.INTEGER,
    SourceId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'FavoriteRecipe',
  });
  return FavoriteRecipe;
};