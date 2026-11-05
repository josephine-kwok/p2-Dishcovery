'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    const sourceData = [
        {
          name : "spoonacularAPI",
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name : "geminiAI",
          createdAt: new Date(),
          updatedAt: new Date()
        }
    ]
    await queryInterface.bulkInsert("Sources", sourceData, {})
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete("Sources", null, {} )
  }
};
