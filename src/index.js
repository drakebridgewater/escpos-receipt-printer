/**
 * Main entry point exports
 * This file provides convenient access to main components
 */

const ReceiptPrinter = require("./printer/ReceiptPrinter");
const PrinterConfig = require("./config/printer.config");
const createApp = require("./app");

module.exports = {
  ReceiptPrinter,
  PrinterConfig,
  createApp,
};

