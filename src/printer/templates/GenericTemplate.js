const ElementRenderer = require("./ElementRenderer");

/**
 * Generic template that accepts JSON element definitions
 * Allows flexible composition of print layouts
 */
class GenericTemplate {
  constructor(printer) {
    this.printer = printer;
    this.renderer = new ElementRenderer(printer);
  }

  /**
   * Render a complete document from element definitions
   * @param {Array<object>} elements - Array of element definitions
   * @returns {Promise<void>}
   */
  async render(elements = []) {
    if (!Array.isArray(elements) || elements.length === 0) {
      throw new Error("Elements must be a non-empty array");
    }

    // Clear buffer
    this.printer.clear();

    // Render each element in order
    for (const element of elements) {
      await this.renderer.render(element);
    }

    // Cut paper
    this.printer.cut();
  }
}

module.exports = GenericTemplate;

