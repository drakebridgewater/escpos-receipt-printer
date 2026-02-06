const express = require("express");
const router = express.Router();
const requirePrinterConnection = require("../middleware/printerStatus");

/**
 * Print todo ticket endpoint
 */
router.post("/print-todo", requirePrinterConnection, async (req, res) => {
  try {
    const { title, assignee, description, copies } = req.body;

    // Validate required fields
    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({
        error: "Title is required and must be a non-empty string",
      });
    }

    // Validate copies parameter
    const numCopies =
      copies !== undefined
        ? Math.max(1, Math.min(100, parseInt(copies) || 1))
        : 1;

    const printer = req.app.locals.printer;

    // Print the ticket
    await printer.printTodoTicket(
      title.trim(),
      assignee ? String(assignee).trim() : null,
      description ? String(description).trim() : null,
      numCopies
    );

    res.json({
      success: true,
      message: `Todo ticket printed successfully (${numCopies} ${numCopies === 1 ? "copy" : "copies"})`,
      ticket: {
        title: title.trim(),
        assignee: assignee ? String(assignee).trim() : null,
        description: description ? String(description).trim() : null,
        copies: numCopies,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Print error:", error);
    res.status(500).json({
      error: "Failed to print ticket",
      details: error.message,
    });
  }
});

module.exports = router;

