const express = require("express");
const router = express.Router();

/**
 * API documentation endpoint
 */
router.get("/", (req, res) => {
  res.json({
    name: "Todo Ticket Printer Server",
    version: "1.0.0",
    endpoints: {
      "GET /": "This help message",
      "GET /health": "Health check",
      "GET /printer-status": "Printer connection status",
      "POST /print-todo": "Print a todo ticket",
      "POST /api/print-shopping-list": "Print a shopping list",
      "GET /ui": "Web UI for printing tickets",
    },
    usage: {
      "POST /print-todo": {
        body: {
          title: "string (required) - The main task title",
          assignee: "string (optional) - Person assigned to the task",
          description: "string (optional) - Additional task details",
          copies: "number (optional) - Number of copies to print (1-100, default: 1)",
        },
      },
      "POST /api/print-shopping-list": {
        body: {
          title: "string (optional) - List title (default: 'Shopping List')",
          items: "array (required) - Array of items (strings or objects with name/quantity)",
          copies: "number (optional) - Number of copies to print (1-100, default: 1)",
        },
      },
    },
    examples: {
      todo: {
        title: "Fix the login bug",
        assignee: "John Doe",
        description:
          "Users are unable to login with special characters in their passwords",
        copies: 2,
      },
      shopping: {
        title: "Grocery Shopping",
        items: [
          "Milk",
          "Bread",
          { name: "Apples", quantity: "2 lbs" },
          { name: "Eggs", quantity: "1 dozen" },
        ],
        copies: 1,
      },
    },
  });
});

module.exports = router;

