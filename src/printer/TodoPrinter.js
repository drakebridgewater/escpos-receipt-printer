const usb = require("usb");
const {
  ThermalPrinter,
  PrinterTypes,
  CharacterSet,
} = require("node-thermal-printer");
const PrinterConfig = require("../config/printer.config");
const TodoTicketTemplate = require("./templates/TodoTicketTemplate");
const ShoppingListTemplate = require("./templates/ShoppingListTemplate");

/**
 * Main printer class for handling TODO ticket printing
 */
class TodoPrinter {
  constructor(config = null) {
    this.config = config || new PrinterConfig();
    this.printer = null;
    this.connected = false;
  }

  /**
   * Connect to the printer
   * @returns {Promise<boolean>} True if connected successfully
   */
  async connect() {
    try {
      if (this.config.isNetworkMode()) {
        return await this._connectNetwork();
      } else {
        return await this._connectUsb();
      }
    } catch (error) {
      console.error("Error initializing printer:", error.message);
      this.connected = false;
      return false;
    }
  }

  /**
   * Connect to network printer
   * @private
   * @returns {Promise<boolean>}
   */
  async _connectNetwork() {
    const networkConfig = this.config.getNetworkConfig();
    console.log(
      `Attempting network connection to ${networkConfig.ip}:${networkConfig.port}`
    );

    this.printer = new ThermalPrinter({
      type: PrinterTypes[this.config.getPrinterType()],
      interface: this.config.getInterfaceString(),
      characterSet: CharacterSet.PC852_LATIN2,
      removeSpecialCharacters: false,
      lineCharacter: "=",
    });

    this.connected = await this.printer.isPrinterConnected();
    return this.connected;
  }

  /**
   * Connect to USB printer
   * @private
   * @returns {Promise<boolean>}
   */
  async _connectUsb() {
    const usbConfig = this.config.getUsbConfig();
    const device = usb.findByIds(usbConfig.vendorId, usbConfig.productId);

    if (!device) {
      console.log("USB device not found");
      this.connected = false;
      return false;
    }

    console.log("USB device found, connecting...");
    this.printer = new ThermalPrinter({
      type: PrinterTypes[this.config.getPrinterType()],
      interface: this.config.getInterfaceString(),
      characterSet: CharacterSet.PC852_LATIN2,
      removeSpecialCharacters: false,
      lineCharacter: "=",
    });

    this.connected = await this.printer.isPrinterConnected();
    return this.connected;
  }

  /**
   * Print a TODO ticket
   * @param {string} title - Task title
   * @param {string|null} assignee - Person assigned
   * @param {string|null} description - Task description
   * @param {number} copies - Number of copies to print (1-100)
   * @returns {Promise<void>}
   */
  async printTodoTicket(title, assignee = null, description = null, copies = 1) {
    if (!this.printer) {
      throw new Error("Printer not initialized");
    }

    if (!this.connected) {
      throw new Error("Printer not connected");
    }

    // Validate copies parameter
    const numCopies = Math.max(1, Math.min(100, parseInt(copies) || 1));

    const template = new TodoTicketTemplate(this.printer);

    try {
      for (let copyNum = 1; copyNum <= numCopies; copyNum++) {
        // Render the ticket template
        template.render(title, assignee, description);

        // Execute print job
        await this.printer.execute();

        console.log(`✅ Ticket printed successfully (copy ${copyNum}/${numCopies})`);
      }
    } catch (error) {
      throw new Error(`Print error: ${error.message}`);
    }
  }

  /**
   * Print a shopping list
   * @param {string} title - List title
   * @param {Array} items - Array of items (strings or objects with name/quantity)
   * @param {number} copies - Number of copies to print (1-100)
   * @returns {Promise<void>}
   */
  async printShoppingList(title = "Shopping List", items = [], copies = 1) {
    if (!this.printer) {
      throw new Error("Printer not initialized");
    }

    if (!this.connected) {
      throw new Error("Printer not connected");
    }

    // Validate items
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("Items must be a non-empty array");
    }

    // Validate copies parameter
    const numCopies = Math.max(1, Math.min(100, parseInt(copies) || 1));

    const template = new ShoppingListTemplate(this.printer);

    try {
      for (let copyNum = 1; copyNum <= numCopies; copyNum++) {
        // Render the shopping list template
        template.render(title, items);

        // Execute print job
        await this.printer.execute();

        console.log(
          `✅ Shopping list printed successfully (copy ${copyNum}/${numCopies})`
        );
      }
    } catch (error) {
      throw new Error(`Print error: ${error.message}`);
    }
  }

  /**
   * Check if printer is connected
   * @returns {boolean}
   */
  isConnected() {
    return this.connected;
  }

  /**
   * Get printer status information
   * @returns {object}
   */
  getStatus() {
    return {
      connected: this.connected,
      ...this.config.getStatusInfo(),
    };
  }

  /**
   * Disconnect from printer
   */
  disconnect() {
    if (this.printer) {
      console.log("Printer disconnected");
      this.connected = false;
    }
  }
}

module.exports = TodoPrinter;

