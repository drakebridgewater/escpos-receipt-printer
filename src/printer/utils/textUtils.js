/**
 * Text utility functions for printer formatting
 */

/**
 * Simple word-wrap function
 * @param {string} text - Text to wrap
 * @param {number} width - Maximum width per line
 * @returns {string} Wrapped text with newlines
 */
function wrapText(text, width) {
  const words = text.split(" ");
  const lines = [];
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;

    if (testLine.length <= width) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) lines.push(currentLine);
  return lines.join("\n");
}

/**
 * Format timestamp for ticket
 * @returns {string} Formatted timestamp string
 */
function formatTimestamp() {
  const now = new Date();

  // Round to nearest hour (9:31 -> 10a, 9:29 -> 9a)
  const roundedHour =
    now.getMinutes() >= 30 ? now.getHours() + 1 : now.getHours();
  const hour12 =
    roundedHour === 0
      ? 12
      : roundedHour > 12
      ? roundedHour - 12
      : roundedHour;
  // AM/PM: 0-11 is AM, 12-24 is PM (24 can occur when rounding 23:31+)
  const ampm = roundedHour >= 12 ? "p" : "a";

  return `${hour12}${ampm} ${now.toLocaleDateString("en-US", {
    weekday: "short",
  })} - ${now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })}`;
}

module.exports = {
  wrapText,
  formatTimestamp,
};

