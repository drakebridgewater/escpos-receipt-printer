const express = require("express");
const TodoPrinter = require("./printer/TodoPrinter");

// Import routes
const indexRoutes = require("./routes/index");
const healthRoutes = require("./routes/health");
const statusRoutes = require("./routes/status");
const printRoutes = require("./routes/print");
const shoppingRoutes = require("./routes/shopping");

/**
 * Create and configure Express application
 * @param {TodoPrinter} printer - Printer instance
 * @returns {express.Application}
 */
function createApp(printer) {
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Store printer instance in app locals for route access
  app.locals.printer = printer;

  // Serve static files (for UI)
  app.use(express.static("public"));

  // Routes
  app.use("/", indexRoutes);
  app.use("/", healthRoutes);
  app.use("/", statusRoutes);
  app.use("/", printRoutes);
  app.use("/", shoppingRoutes);

  return app;
}

module.exports = createApp;

