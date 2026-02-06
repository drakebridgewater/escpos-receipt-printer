const { wrapText, formatTimestamp } = require("../utils/textUtils");

/**
 * Template for rendering TODO tickets
 */
class TodoTicketTemplate {
  constructor(printer) {
    this.printer = printer;
  }

  /**
   * Render a complete TODO ticket
   * @param {string} title - Task title
   * @param {string|null} assignee - Person assigned
   * @param {string|null} description - Task description
   */
  render(title, assignee = null, description = null) {
    // Clear buffer
    this.printer.clear();

    // Top header with emphasis
    this.renderHeader();

    // Task title section
    this.renderTitle(title);

    // Assignee section
    if (assignee && assignee.trim()) {
      this.renderAssignee(assignee);
    }

    // Description section
    if (description && description.trim()) {
      this.renderDescription(description);
    }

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
    this.printer.println(" TODO ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.setTextNormal();
  }

  /**
   * Render the title section
   * @param {string} title - Task title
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
   * Render the assignee section
   * @param {string} assignee - Person assigned
   */
  renderAssignee(assignee) {
    this.printer.setTextSize(1, 1);
    this.printer.bold(true);
    this.printer.print("OWNER: ");
    this.printer.bold(false);
    this.printer.underline(true);
    this.printer.println(assignee.trim());
    this.printer.underline(false);
    this.printer.newLine();
  }

  /**
   * Render the description section
   * @param {string} description - Task description
   */
  renderDescription(description) {
    this.printer.bold(true);
    this.printer.println("NOTES:");
    this.printer.bold(false);

    // Indent and wrap description
    // Normal text: 28 chars minus "> " (2 chars) = 26 chars available
    const wrappedDesc = wrapText(description.trim(), 26);
    wrappedDesc.split("\n").forEach((line) => {
      this.printer.println(`> ${line}`);
    });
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

module.exports = TodoTicketTemplate;

