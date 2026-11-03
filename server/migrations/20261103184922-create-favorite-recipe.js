'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('FavoriteRecipes', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false
      },
      imgUrl: {
        type: Sequelize.STRING
      },
      ingredients: {
        type: Sequelize.JSONB,
        allowNull: false
      },
      instructions: {
        type: Sequelize.JSONB,
        allowNull: false
      },
      readyInMinutes: {
        type: Sequelize.INTEGER
      },
      spoonacularRecipeId: {
        type: Sequelize.INTEGER
      },
      UserId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
            model: "Users",
            key:"id"
        }, 
        onDelete: "cascade",
        onUpdate:"cascade"
      },
      SourceId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
            model: "Sources",
            key:"id"
        }, 
        onDelete: "cascade",
        onUpdate:"cascade"
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('FavoriteRecipes');
  }
};