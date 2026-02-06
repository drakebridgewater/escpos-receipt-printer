const express = require("express");
const router = express.Router();
const requirePrinterConnection = require("../middleware/printerStatus");

/**
 * Kid-friendly print endpoints
 */
router.post("/api/print-kids", requirePrinterConnection, async (req, res) => {
  try {
    const { type, options = {}, copies = 1 } = req.body;

    // Validate type
    const validTypes = [
      "reward-chart",
      "name-tag",
      "tic-tac-toe",
      "certificate",
      "checklist",
      "joke",
      "drawing-prompt",
    ];

    if (!type || !validTypes.includes(type)) {
      return res.status(400).json({
        error: `Type must be one of: ${validTypes.join(", ")}`,
      });
    }

    // Validate copies parameter
    const numCopies =
      copies !== undefined
        ? Math.max(1, Math.min(100, parseInt(copies) || 1))
        : 1;

    const printer = req.app.locals.printer;

    // Print the kid-friendly content
    await printer.printKidFriendly(type, options, numCopies);

    res.json({
      success: true,
      message: `Printed successfully! (${numCopies} ${numCopies === 1 ? "copy" : "copies"})`,
      type: type,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Print error:", error);
    res.status(500).json({
      error: "Failed to print",
      details: error.message,
    });
  }
});

module.exports = router;

