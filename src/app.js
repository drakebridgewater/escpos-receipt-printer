const express = require("express");
const ReceiptPrinter = require("./printer/ReceiptPrinter");

// Import routes
const indexRoutes = require("./routes/index");
const healthRoutes = require("./routes/health");
const statusRoutes = require("./routes/status");
const printRoutes = require("./routes/print");
const shoppingRoutes = require("./routes/shopping");
const customRoutes = require("./routes/custom");
const kidsRoutes = require("./routes/kids");

/**
 * Create and configure Express application
 * @param {ReceiptPrinter} printer - Printer instance
 * @returns {express.Application}
 */
function createApp(printer) {
  const app = express();

  // Middleware
  // Increase body size limit to handle large images (50MB)
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));
  
  // Add timeout for requests (5 minutes for large image processing)
  app.use((req, res, next) => {
    req.setTimeout(300000); // 5 minutes
    res.setTimeout(300000);
    next();
  });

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
  app.use("/", customRoutes);
  app.use("/", kidsRoutes);

  return app;
}

module.exports = createApp;

