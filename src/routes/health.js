const express = require("express");
const router = express.Router();

/**
 * Health check endpoint
 */
router.get("/health", (req, res) => {
  const printer = req.app.locals.printer;
  
  res.json({
    status: "ok",
    printer: printer && printer.isConnected() ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;

