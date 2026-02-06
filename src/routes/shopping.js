const express = require("express");
const router = express.Router();
const requirePrinterConnection = require("../middleware/printerStatus");

/**
 * Print shopping list endpoint
 */
router.post("/api/print-shopping-list", requirePrinterConnection, async (req, res) => {
  try {
    const { title, items, copies } = req.body;

    // Validate items field
    if (!items || !Array.isArray(items)) {
      return res.status(400).json({
        error: "Items is required and must be an array",
      });
    }

    if (items.length === 0) {
      return res.status(400).json({
        error: "Items array cannot be empty",
      });
    }

    // Validate copies parameter
    const numCopies =
      copies !== undefined
        ? Math.max(1, Math.min(100, parseInt(copies) || 1))
        : 1;

    const printer = req.app.locals.printer;

    // Print the shopping list
    await printer.printShoppingList(
      title ? String(title).trim() : "Shopping List",
      items,
      numCopies
    );

    res.json({
      success: true,
      message: `Shopping list printed successfully (${numCopies} ${numCopies === 1 ? "copy" : "copies"})`,
      list: {
        title: title ? String(title).trim() : "Shopping List",
        items: items,
        itemCount: items.length,
        copies: numCopies,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Print error:", error);
    res.status(500).json({
      error: "Failed to print shopping list",
      details: error.message,
    });
  }
});

module.exports = router;

