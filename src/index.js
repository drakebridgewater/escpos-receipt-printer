/**
 * Main entry point exports
 * This file provides convenient access to main components
 */

const TodoPrinter = require("./printer/TodoPrinter");
const PrinterConfig = require("./config/printer.config");
const createApp = require("./app");

module.exports = {
  TodoPrinter,
  PrinterConfig,
  createApp,
};

