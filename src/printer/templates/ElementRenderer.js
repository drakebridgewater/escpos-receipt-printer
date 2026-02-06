const { wrapText } = require("../utils/textUtils");
const { convertEmojiToAscii } = require("../utils/emojiConverter");
const { processImageForPrinter } = require("../utils/imageProcessor");

/**
 * Renders individual elements for the generic template system
 */
class ElementRenderer {
  constructor(printer) {
    this.printer = printer;
  }

  /**
   * Render an element based on its type
   * @param {object} element - Element definition
   * @returns {Promise<void>}
   */
  async render(element) {
    const { type } = element;

    switch (type) {
      case "title":
        this.renderTitle(element);
        break;
      case "text":
        this.renderText(element);
        break;
      case "list":
        this.renderList(element);
        break;
      case "image":
        await this.renderImage(element);
        break;
      case "emoji":
        this.renderEmoji(element);
        break;
      case "divider":
        this.renderDivider(element);
        break;
      case "spacer":
        this.renderSpacer(element);
        break;
      default:
        console.warn(`Unknown element type: ${type}`);
    }
  }

  /**
   * Render title element
   * @param {object} element - { type: "title", text: string, size?: "small"|"normal"|"large"|"xlarge", align?: "left"|"center"|"right", bold?: boolean, underline?: boolean, invert?: boolean }
   */
  renderTitle(element) {
    const { 
      text, 
      size = "large", 
      align = "center", 
      bold = true,
      underline = false,
      invert = false
    } = element;

    if (!text) return;

    // Set alignment
    if (align === "center") this.printer.alignCenter();
    else if (align === "right") this.printer.alignRight();
    else this.printer.alignLeft();

    // Set text size
    if (size === "xlarge") {
      this.printer.setTextSize(2, 2); // Double width and double height
    } else if (size === "large") {
      this.printer.setTextSize(1, 2); // Double width and height
    } else if (size === "small") {
      this.printer.setTextSize(1, 1);
    } else {
      this.printer.setTextSize(1, 1); // normal
    }

    // Set formatting
    if (bold) this.printer.bold(true);
    if (underline) this.printer.underline(true);
    if (invert) this.printer.invert(true);

    // Convert emojis and wrap text
    const processedText = convertEmojiToAscii(text);
    let width;
    if (size === "xlarge") {
      width = 7; // Quadruple size uses 1/4 the chars
    } else if (size === "large") {
      width = 14; // Double-width uses half the chars
    } else {
      width = 28; // Normal width
    }
    const wrappedText = wrapText(processedText, width);

    wrappedText.split("\n").forEach((line) => {
      this.printer.println(line);
    });

    // Reset formatting
    if (invert) this.printer.invert(false);
    if (underline) this.printer.underline(false);
    if (bold) this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.alignLeft();
    this.printer.newLine();
  }

  /**
   * Render text element
   * @param {object} element - { type: "text", text: string, size?: "small"|"normal", align?: "left"|"center"|"right", bold?: boolean, italic?: boolean, underline?: boolean }
   */
  renderText(element) {
    const {
      text,
      size = "normal",
      align = "left",
      bold = false,
      italic = false,
      underline = false,
    } = element;

    if (!text) return;

    // Set alignment
    if (align === "center") this.printer.alignCenter();
    else if (align === "right") this.printer.alignRight();
    else this.printer.alignLeft();

    // Set text size
    if (size === "small") {
      this.printer.setTextSize(1, 1);
    } else {
      this.printer.setTextSize(1, 1);
    }

    // Set formatting
    if (bold) this.printer.bold(true);
    if (underline) this.printer.underline(true);
    // Note: italic is not typically supported by thermal printers

    // Convert emojis and wrap text
    const processedText = convertEmojiToAscii(text);
    const wrappedText = wrapText(processedText, 28);

    wrappedText.split("\n").forEach((line) => {
      this.printer.println(line);
    });

    // Reset formatting
    if (bold) this.printer.bold(false);
    if (underline) this.printer.underline(false);
    this.printer.setTextNormal();
    this.printer.alignLeft();
    this.printer.newLine();
  }

  /**
   * Render list element
   * @param {object} element - { type: "list", items: Array<string|object>, style?: "bullet"|"checkbox"|"numbered" }
   */
  renderList(element) {
    const { items = [], style = "bullet" } = element;

    if (!Array.isArray(items) || items.length === 0) return;

    this.printer.setTextSize(1, 1);
    this.printer.alignLeft();

    items.forEach((item, index) => {
      const itemText =
        typeof item === "string" ? item : item.name || item.text || String(item);
      const quantity = item.quantity ? ` (${item.quantity})` : "";

      // Convert emojis
      const processedText = convertEmojiToAscii(`${itemText}${quantity}`);

      // Add prefix based on style
      let prefix = "";
      if (style === "checkbox") {
        prefix = "[ ] ";
      } else if (style === "numbered") {
        prefix = `${index + 1}. `;
      } else {
        prefix = "• ";
      }

      // Wrap text
      const wrappedItem = wrapText(processedText, 24); // 28 - 4 for prefix
      const lines = wrappedItem.split("\n");

      // First line with prefix
      this.printer.print(prefix);
      this.printer.println(lines[0]);

      // Additional lines with indentation
      for (let i = 1; i < lines.length; i++) {
        this.printer.println(`    ${lines[i]}`);
      }
    });

    this.printer.newLine();
  }

  /**
   * Render image element
   * @param {object} element - { type: "image", data: string (base64), width?: number }
   */
  async renderImage(element) {
    const { data, width } = element;

    if (!data) return;

    try {
      // Process image for printer
      const imageBuffer = await processImageForPrinter(data, width);

      // Print image using node-thermal-printer
      // node-thermal-printer uses printImageBuffer method
      if (this.printer.printImageBuffer) {
        this.printer.printImageBuffer(imageBuffer);
      } else if (this.printer.printImage) {
        // Some versions might use printImage
        this.printer.printImage(imageBuffer);
      } else {
        console.warn("Image printing not supported by printer instance");
        this.printer.println("[Image printing not available]");
      }

      this.printer.newLine();
    } catch (error) {
      console.error("Error rendering image:", error.message);
      this.printer.println("[Image could not be printed]");
      this.printer.newLine();
    }
  }

  /**
   * Render emoji element
   * @param {object} element - { type: "emoji", code: string, size?: "small"|"normal"|"large" }
   */
  renderEmoji(element) {
    const { code, size = "normal" } = element;

    if (!code) return;

    // Convert emoji code to actual emoji, then to ASCII
    let emoji;
    try {
      // If code is a unicode string like "1F600", convert it
      if (/^[0-9A-Fa-f]+$/.test(code)) {
        emoji = String.fromCodePoint(parseInt(code, 16));
      } else {
        emoji = code; // Assume it's already an emoji
      }
    } catch (e) {
      emoji = code; // Fallback to code as-is
    }

    const ascii = convertEmojiToAscii(emoji);

    // Set size
    if (size === "large") {
      this.printer.setTextSize(2, 2);
    } else if (size === "small") {
      this.printer.setTextSize(1, 1);
    } else {
      this.printer.setTextSize(1, 1);
    }

    this.printer.alignCenter();
    this.printer.println(ascii);
    this.printer.setTextNormal();
    this.printer.alignLeft();
    this.printer.newLine();
  }

  /**
   * Render divider element
   * @param {object} element - { type: "divider", character?: string, style?: "single"|"double" }
   */
  renderDivider(element) {
    const { character, style = "single" } = element;

    this.printer.alignLeft();

    if (character) {
      // Use custom character
      const line = character.repeat(28);
      this.printer.println(line);
    } else {
      // Use drawLine method
      this.printer.drawLine();
    }

    this.printer.newLine();
  }

  /**
   * Render spacer element
   * @param {object} element - { type: "spacer", height?: number }
   */
  renderSpacer(element) {
    const { height = 1 } = element;

    for (let i = 0; i < height; i++) {
      this.printer.newLine();
    }
  }
}

module.exports = ElementRenderer;

