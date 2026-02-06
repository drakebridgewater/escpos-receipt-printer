// Load environment variables first, before reading any process.env values
require("dotenv").config();

const ReceiptPrinter = require("./printer/ReceiptPrinter");
const createApp = require("./app");

const port = process.env.PORT || 3000;

// Initialize printer
const printer = new ReceiptPrinter();

// Create Express app
const app = createApp(printer);

// Start server
const server = app.listen(port, async () => {
  console.log(
    `📋 Todo Ticket Printer Server running on http://localhost:${port}`
  );
  console.log(`📄 Visit http://localhost:${port} for API documentation`);

  // Connect to printer after server starts
  console.log("🔌 Connecting to printer...");
  const connected = await printer.connect();

  if (connected) {
    console.log("🖨️  Printer status: Connected ✅");
  } else {
    console.log("🖨️  Printer status: Not connected ❌");
    console.log(
      "    Make sure the printer is powered on and connected via USB or network"
    );
  }
});

// Graceful shutdown
function shutdown(signal) {
  console.log(`\n${signal} received. Shutting down server...`);
  printer.disconnect();
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

module.exports = server;
