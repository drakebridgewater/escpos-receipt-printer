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
      "POST /api/print-custom": "Print a custom document from element definitions",
      "POST /api/print-kids": "Print kid-friendly content (reward charts, games, etc.)",
      "GET /ui": "Web UI for printing tickets",
      "GET /kids.html": "Kids-friendly print page",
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
      "POST /api/print-kids": {
        body: {
          type: "string (required) - Type: 'reward-chart', 'name-tag', 'tic-tac-toe', 'certificate', 'checklist', 'joke', 'drawing-prompt'",
          options: "object (optional) - Options vary by type",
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
      custom: {
        elements: [
          { type: "title", text: "Custom Document", size: "large", align: "center" },
          { type: "divider" },
          { type: "text", text: "This is a custom document with multiple elements." },
          { type: "list", items: ["Item 1", "Item 2", "Item 3"], style: "bullet" },
          { type: "emoji", code: "1F600", size: "large" },
        ],
        copies: 1,
      },
      kids: {
        rewardChart: {
          type: "reward-chart",
          options: { name: "Alex", stars: 5 },
          copies: 1,
        },
        nameTag: {
          type: "name-tag",
          options: { name: "Alex" },
          copies: 1,
        },
        ticTacToe: {
          type: "tic-tac-toe",
          options: { player1: "Alex", player2: "Mom" },
          copies: 1,
        },
        certificate: {
          type: "certificate",
          options: { name: "Alex", achievement: "Being Awesome!" },
          copies: 1,
        },
        joke: {
          type: "joke",
          options: {},
          copies: 1,
        },
      },
    },
  });
});

module.exports = router;

