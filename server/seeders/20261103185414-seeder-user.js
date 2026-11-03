'use strict';

const { hashPassword } = require('../helpers/bcrypt');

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
    const users = [
        {
           username : "user1",
           email: "user1@gmail.com",
           password: hashPassword("12345"),
           createdAt: new Date(),
           updatedAt: new Date()

        },
        {
           username : "user2",
           email: "user2@gmail.com",
           password: hashPassword("12345"),
           createdAt: new Date(),
           updatedAt: new Date()
        }
    ]
    await queryInterface.bulkInsert("Users", users, {})
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete("Users", null, {})
  }
};
