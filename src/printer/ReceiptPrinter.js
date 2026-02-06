const usb = require("usb");
const {
  ThermalPrinter,
  PrinterTypes,
  CharacterSet,
} = require("node-thermal-printer");
const PrinterConfig = require("../config/printer.config");
const TodoTicketTemplate = require("./templates/TodoTicketTemplate");
const ShoppingListTemplate = require("./templates/ShoppingListTemplate");
const GenericTemplate = require("./templates/GenericTemplate");
const KidFriendlyTemplate = require("./templates/KidFriendlyTemplate");

/**
 * Main receipt printer class for handling various print jobs
 * Supports TODO tickets, shopping lists, and custom documents
 */
class ReceiptPrinter {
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
   * Print a custom document from element definitions
   * @param {Array<object>} elements - Array of element definitions
   * @param {number} copies - Number of copies to print (1-100)
   * @returns {Promise<void>}
   */
  async printCustom(elements = [], copies = 1) {
    if (!this.printer) {
      throw new Error("Printer not initialized");
    }

    if (!this.connected) {
      throw new Error("Printer not connected");
    }

    // Validate elements
    if (!Array.isArray(elements) || elements.length === 0) {
      throw new Error("Elements must be a non-empty array");
    }

    // Validate copies parameter
    const numCopies = Math.max(1, Math.min(100, parseInt(copies) || 1));

    const template = new GenericTemplate(this.printer);

    try {
      for (let copyNum = 1; copyNum <= numCopies; copyNum++) {
        // Render the custom template
        await template.render(elements);

        // Execute print job
        await this.printer.execute();

        console.log(
          `✅ Custom document printed successfully (copy ${copyNum}/${numCopies})`
        );
      }
    } catch (error) {
      throw new Error(`Print error: ${error.message}`);
    }
  }

  /**
   * Print kid-friendly content
   * @param {string} type - Type of kid-friendly printout
   * @param {object} options - Options for the printout
   * @param {number} copies - Number of copies to print (1-100)
   * @returns {Promise<void>}
   */
  async printKidFriendly(type, options = {}, copies = 1) {
    if (!this.printer) {
      throw new Error("Printer not initialized");
    }

    if (!this.connected) {
      throw new Error("Printer not connected");
    }

    // Validate copies parameter
    const numCopies = Math.max(1, Math.min(100, parseInt(copies) || 1));

    const template = new KidFriendlyTemplate(this.printer);

    try {
      for (let copyNum = 1; copyNum <= numCopies; copyNum++) {
        switch (type) {
          case "reward-chart":
            template.printRewardChart(options.name, options.stars || 5);
            break;
          case "name-tag":
            template.printNameTag(options.name);
            break;
          case "tic-tac-toe":
            template.printTicTacToe(options.player1, options.player2);
            break;
          case "certificate":
            template.printCertificate(options.name, options.achievement);
            break;
          case "checklist":
            template.printChecklist(options.title, options.items);
            break;
          case "joke":
            template.printJoke();
            break;
          case "drawing-prompt":
            template.printDrawingPrompt(options.prompt);
            break;
          default:
            throw new Error(`Unknown kid-friendly type: ${type}`);
        }

        // Execute print job
        await this.printer.execute();

        console.log(
          `✅ Kid-friendly ${type} printed successfully (copy ${copyNum}/${numCopies})`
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

module.exports = ReceiptPrinter;

