const { wrapText, formatTimestamp } = require("../utils/textUtils");

/**
 * Template for rendering shopping lists
 */
class ShoppingListTemplate {
  constructor(printer) {
    this.printer = printer;
  }

  /**
   * Render a complete shopping list
   * @param {string} title - List title
   * @param {Array} items - Array of items (strings or objects with name/quantity)
   */
  render(title, items = []) {
    // Clear buffer
    this.printer.clear();

    // Top header with emphasis
    this.renderHeader();

    // List title section
    this.renderTitle(title);

    // Items section
    if (items && items.length > 0) {
      this.renderItems(items);
    }

    // Item count
    this.renderItemCount(items.length);

    // Timestamp
    this.renderTimestamp();

    // Cut paper
    this.printer.cut();
  }

  /**
   * Render the header section
   */
  renderHeader() {
    this.printer.alignCenter();
    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.invert(true);
    this.printer.println(" SHOPPING ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.setTextNormal();
  }

  /**
   * Render the title section
   * @param {string} title - List title
   */
  renderTitle(title) {
    this.printer.alignLeft();
    this.printer.drawLine();

    // Title with large text
    // Double-width text: 28 chars / 2 = 14 effective width
    this.printer.setTextSize(1, 2);
    this.printer.bold(true);
    const wrappedTitle = wrapText(title, 14);
    wrappedTitle.split("\n").forEach((line) => {
      this.printer.println(line);
    });
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();
  }

  /**
   * Render the items section
   * @param {Array} items - Array of items
   */
  renderItems(items) {
    this.printer.setTextSize(1, 1);
    items.forEach((item) => {
      const itemText =
        typeof item === "string" ? item : item.name || item.item || String(item);
      const quantity = item.quantity ? ` (${item.quantity})` : "";

      // Checkbox and item
      this.printer.bold(false);
      this.printer.print("[ ] ");

      // Wrap long item names
      // Normal text: 28 chars minus "[ ] " (4 chars) = 24 chars available
      const wrappedItem = wrapText(`${itemText}${quantity}`, 24);
      const lines = wrappedItem.split("\n");

      // First line
      this.printer.println(lines[0]);

      // Additional lines with indentation
      for (let i = 1; i < lines.length; i++) {
        this.printer.println(`    ${lines[i]}`);
      }
    });
    this.printer.newLine();
  }

  /**
   * Render the item count
   * @param {number} count - Number of items
   */
  renderItemCount(count) {
    this.printer.alignCenter();
    this.printer.setTextSize(1, 1);
    this.printer.bold(true);
    this.printer.println(`Total Items: ${count}`);
    this.printer.bold(false);
    this.printer.newLine();
  }

  /**
   * Render the timestamp section
   */
  renderTimestamp() {
    this.printer.alignCenter();
    this.printer.setTextSize(1, 1);
    const timestamp = formatTimestamp();
    this.printer.println(timestamp);
    this.printer.setTextNormal();
    this.printer.alignLeft();
  }
}

module.exports = ShoppingListTemplate;

