const emoji = require("node-emoji");

/**
 * Emoji to ASCII art conversion utilities
 * Since thermal printers have limited emoji support, we convert to ASCII art
 * Uses node-emoji package for better emoji handling
 */

// Enhanced emoji to ASCII mappings
// These are more readable ASCII representations
const EMOJI_TO_ASCII = {
  // Faces
  "😀": ":-)",
  "😃": ":-D",
  "😄": ":-D",
  "😁": ":-D",
  "😆": "X-D",
  "😅": ":-)",
  "😂": ":'-)",
  "🤣": ":'-D",
  "😊": ":-)",
  "😇": "O:-)",
  "🙂": ":-)",
  "🙃": "(-:",
  "😉": ";-)",
  "😌": ":-)",
  "😍": ":-*",
  "🥰": ":-*",
  "😘": ":-*",
  "😗": ":-*",
  "😙": ":-*",
  "😚": ":-*",
  "😋": ":-P",
  "😛": ":-P",
  "😝": ":-P",
  "😜": ";-P",
  "🤪": ":-P",
  "🤨": ":-|",
  "🧐": ":-|",
  "🤓": "8-)",
  "😎": "8-)",
  "🤩": "*-)",
  "🥳": ":-D",
  "😏": ":-)",
  "😒": ":-(",
  "😞": ":-(",
  "😔": ":-(",
  "😟": ":-(",
  "😕": ":-(",
  "🙁": ":-(",
  "☹️": ":-(",
  "😣": ":-(",
  "😖": ":-(",
  "😫": ":-(",
  "😩": ":-(",
  "🥺": ":'-(",
  "😢": ":'-(",
  "😭": ":'-(",
  "😤": ":-@",
  "😠": ":-@",
  "😡": ":-@",
  "🤬": ":-@",
  "🤯": ":-O",
  "😳": ":-O",
  "🥵": ":-O",
  "🥶": ":-(",
  "😱": ":-O",
  "😨": ":-O",
  "😰": ":-O",
  "😥": ":-(",
  "😓": ":-(",
  "🤗": ":-)",
  "🤔": ":-?",
  "🤭": ":-)",
  "🤫": ":-)",
  "🤥": ":-)",
  "😶": ":-|",
  "😐": ":-|",
  "😑": ":-|",
  "😬": ":-|",
  "🙄": ":-|",
  "😯": ":-O",
  "😦": ":-O",
  "😧": ":-O",
  "😮": ":-O",
  "😲": ":-O",
  "🥱": ":-O",
  "😴": "zZz",
  "🤤": ":-P",
  "😪": "zZz",
  "😵": "X-(",
  "🤐": ":-|",
  "🥴": "X-(",
  "🤢": ":-(",
  "🤮": ":-(",
  "🤧": ":-(",
  "😷": ":-)",
  "🤒": ":-(",
  "🤕": ":-(",
  "🤑": ":-$",
  "🤠": ":-)",
  "😈": ">:-)",
  "👿": ">:-(",
  "👹": ">:-(",
  "👺": ">:-)",
  "🤡": ":-)",
  "💩": ":-P",
  "👻": ":-)",
  "💀": "X-(",
  "☠️": "X-(",
  "👽": ":-)",
  "👾": ":-)",
  "🤖": ":-)",
  "🎃": ":-)",
  
  // Hearts
  "❤️": "<3",
  "🧡": "<3",
  "💛": "<3",
  "💚": "<3",
  "💙": "<3",
  "💜": "<3",
  "🖤": "<3",
  "🤍": "<3",
  "🤎": "<3",
  "💔": "</3",
  "❣️": "<3",
  "💕": "<3",
  "💞": "<3",
  "💓": "<3",
  "💗": "<3",
  "💖": "<3",
  "💘": "<3",
  "💝": "<3",
  "💟": "<3",
  
  // Symbols
  "✅": "[X]",
  "❌": "[ ]",
  "⭐": "*",
  "🌟": "*",
  "💫": "*",
  "✨": "*",
  "🔥": "***",
  "💥": "***",
  "💢": ":-@",
  "💦": ":-)",
  "💨": ":-)",
  "💤": "zZz",
  "💭": ":-)",
  "💬": ":-)",
  "🗨️": ":-)",
  "🗯️": ":-@",
  "💯": "100",
  
  // Hands
  "👍": ":-)",
  "👎": ":-(",
  "👌": "OK",
  "✌️": "V",
  "🤞": ":-)",
  "🤟": ":-)",
  "🤘": ":-)",
  "🤙": ":-)",
  "👋": ":-)",
  "🤚": ":-)",
  "🖐": ":-)",
  "✋": ":-)",
  "🖖": ":-)",
  "👏": ":-)",
  "🙌": ":-)",
  "👐": ":-)",
  "🤲": ":-)",
  "🤝": ":-)",
  "🙏": ":-)",
};

/**
 * Convert emoji to ASCII art
 * @param {string} text - Text that may contain emojis
 * @returns {string} Text with emojis replaced by ASCII art
 */
function convertEmojiToAscii(text) {
  if (!text) return text;

  let result = text;

  // First, try direct mapping from our custom table
  for (const [emojiChar, ascii] of Object.entries(EMOJI_TO_ASCII)) {
    result = result.replace(new RegExp(emojiChar, "g"), ascii);
  }

  // For any remaining emojis, try to get description from node-emoji
  // and convert to a simple text representation
  const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu;
  result = result.replace(emojiRegex, (match) => {
    // If we already replaced it, skip
    if (EMOJI_TO_ASCII[match]) {
      return EMOJI_TO_ASCII[match];
    }

    // Try to get emoji name/description
    try {
      const emojiName = emoji.which(match);
      if (emojiName) {
        // Convert emoji name to a simple text representation
        // e.g., "smile" -> ":)"
        const name = emojiName.replace(/:/g, "").toLowerCase();
        if (name.includes("smile") || name.includes("happy")) return ":-)";
        if (name.includes("sad") || name.includes("cry")) return ":-(";
        if (name.includes("heart") || name.includes("love")) return "<3";
        if (name.includes("thumbs")) return ":-)";
        if (name.includes("fire") || name.includes("flame")) return "***";
        if (name.includes("star")) return "*";
        if (name.includes("check") || name.includes("tick")) return "[X]";
        if (name.includes("cross") || name.includes("x")) return "[ ]";
        // Default fallback
        return `[${name}]`;
      }
    } catch (e) {
      // If node-emoji can't handle it, use generic fallback
    }

    // Ultimate fallback
    return "[?]";
  });

  return result;
}

/**
 * Check if text contains emojis
 * @param {string} text - Text to check
 * @returns {boolean} True if text contains emojis
 */
function hasEmoji(text) {
  if (!text) return false;
  const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu;
  return emojiRegex.test(text);
}

/**
 * Get emoji name/description (for debugging or advanced use)
 * @param {string} emojiChar - Emoji character
 * @returns {string|null} Emoji name or null
 */
function getEmojiName(emojiChar) {
  try {
    return emoji.which(emojiChar);
  } catch (e) {
    return null;
  }
}

module.exports = {
  convertEmojiToAscii,
  hasEmoji,
  getEmojiName,
  EMOJI_TO_ASCII,
};
