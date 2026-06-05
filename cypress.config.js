const { defineConfig } = require('cypress');
require('dotenv').config();

module.exports = defineConfig({
  env: {
    CLICKUP_TOKEN: process.env.CLICKUP_TOKEN,
    TEAM_ID: process.env.TEAM_ID
  },

  e2e: {
    baseUrl: 'https://api.clickup.com/api/v2'
  }
});
