const express = require("express");
const router = express.Router();
const requirePrinterConnection = require("../middleware/printerStatus");

/**
 * Print custom document endpoint
 */
router.post("/api/print-custom", requirePrinterConnection, async (req, res) => {
  try {
    const { elements, copies } = req.body;

    // Validate elements field
    if (!elements || !Array.isArray(elements)) {
      return res.status(400).json({
        error: "Elements is required and must be an array",
      });
    }

    if (elements.length === 0) {
      return res.status(400).json({
        error: "Elements array cannot be empty",
      });
    }

    // Validate copies parameter
    const numCopies =
      copies !== undefined
        ? Math.max(1, Math.min(100, parseInt(copies) || 1))
        : 1;

    const printer = req.app.locals.printer;

    // Print the custom document
    await printer.printCustom(elements, numCopies);

    res.json({
      success: true,
      message: `Custom document printed successfully (${numCopies} ${numCopies === 1 ? "copy" : "copies"})`,
      document: {
        elementCount: elements.length,
        copies: numCopies,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Print error:", error);
    res.status(500).json({
      error: "Failed to print custom document",
      details: error.message,
    });
  }
});

module.exports = router;

