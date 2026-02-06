/**
 * Middleware to check if printer is connected before processing requests
 */
function requirePrinterConnection(req, res, next) {
  // Get printer instance from app locals
  const printer = req.app.locals.printer;
  
  if (!printer || !printer.isConnected()) {
    return res.status(503).json({
      error: "Printer is not connected",
    });
  }
  
  next();
}

module.exports = requirePrinterConnection;

