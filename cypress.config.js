const { defineConfig } = require("cypress");
const registerSftpTasks = require("./cypress/plugins/sftp-tasks");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:4200/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
      registerSftpTasks(on);
    },
    defaultCommandTimeout: 10000,
    execTimeout: 120000,
    taskTimeout: 120000, // 🔧 Increase task timeout to 120 seconds
  },
});
