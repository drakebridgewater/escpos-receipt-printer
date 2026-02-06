const express = require("express");
const router = express.Router();

/**
 * Get printer status endpoint
 */
router.get("/printer-status", (req, res) => {
  const printer = req.app.locals.printer;
  
  if (!printer) {
    return res.json({
      connected: false,
      error: "Printer not initialized",
    });
  }
  
  res.json(printer.getStatus());
});

module.exports = router;

