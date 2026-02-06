# Source Code Structure

This directory contains the modular source code for the Todo Ticket Printer Server.

## Directory Structure

```
src/
├── server.js              # Application entry point
├── app.js                 # Express app setup and configuration
├── index.js              # Main exports for programmatic access
│
├── config/                # Configuration modules
│   └── printer.config.js # Printer configuration management
│
├── printer/              # Printer-related classes
│   ├── ReceiptPrinter.js   # Main printer class
│   ├── templates/        # Print templates
│   │   └── TodoTicketTemplate.js
│   └── utils/            # Utility functions
│       └── textUtils.js
│
├── routes/               # API route handlers
│   ├── index.js         # API documentation route
│   ├── health.js        # Health check route
│   ├── status.js        # Printer status route
│   └── print.js         # Print todo ticket route
│
└── middleware/           # Express middleware
    └── printerStatus.js # Printer connection check middleware
```

## Module Overview

### Entry Points

- **`server.js`**: Main entry point that starts the server and connects to the printer
- **`app.js`**: Creates and configures the Express application
- **`index.js`**: Exports main components for programmatic use

### Configuration

- **`config/printer.config.js`**: Loads and manages printer configuration from environment variables

### Printer

- **`printer/ReceiptPrinter.js`**: Main printer class that handles connection and printing
- **`printer/templates/TodoTicketTemplate.js`**: Template for rendering TODO tickets
- **`printer/utils/textUtils.js`**: Text formatting utilities (word wrap, timestamp formatting)

### Routes

Each route file exports an Express router:
- **`routes/index.js`**: API documentation endpoint
- **`routes/health.js`**: Health check endpoint
- **`routes/status.js`**: Printer status endpoint
- **`routes/print.js`**: Print todo ticket endpoint

### Middleware

- **`middleware/printerStatus.js`**: Middleware to ensure printer is connected before processing requests

## Adding New Features

### Adding a New Route

1. Create a new file in `routes/` directory
2. Export an Express router with your routes
3. Import and use it in `app.js`

Example:
```javascript
// routes/custom.js
const express = require("express");
const router = express.Router();

router.get("/custom", (req, res) => {
  res.json({ message: "Custom route" });
});

module.exports = router;
```

Then in `app.js`:
```javascript
const customRoutes = require("./routes/custom");
app.use("/", customRoutes);
```

### Adding a New Template

1. Create a new template class in `printer/templates/`
2. Follow the pattern of `TodoTicketTemplate.js`
3. Use it in `ReceiptPrinter.js` or create a new printer method

### Adding a New Middleware

1. Create a new file in `middleware/`
2. Export a middleware function
3. Use it in routes or in `app.js`

## Benefits of This Structure

- **Modularity**: Each component has a single responsibility
- **Testability**: Easy to test individual modules in isolation
- **Maintainability**: Clear separation of concerns
- **Extensibility**: Easy to add new features without modifying existing code
- **Reusability**: Components can be reused in different contexts

