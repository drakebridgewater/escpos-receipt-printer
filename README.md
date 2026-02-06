# Receipt Printer Server

Node.js application for printing various documents on thermal receipt printers, including TODO tickets, shopping lists, custom documents, and kid-friendly content.

## Features

- 🎫 **TODO Tickets** - Print task tickets with title, assignee, and description
- 🛒 **Shopping Lists** - Print formatted shopping lists with checkboxes
- 🎨 **Custom Editor** - Drag-and-drop visual editor for creating custom print layouts
- 👶 **Kids Mode** - Fun print templates for kids (reward charts, games, certificates, jokes, etc.)
- 🖼️ **Image Support** - Upload and print images (automatically optimized for thermal printers)
- 😀 **Emoji Support** - Visual emoji picker and emoji-to-ASCII conversion
- 📋 **Multiple Element Types** - Titles, text, lists, images, emojis, dividers, and spacers
- 🔢 **Multiple Copies** - Print 1-100 copies of any document
- 🖨️ Support for USB and network thermal printers
- 📋 RESTful API endpoints
- 🐳 Docker support (recommended for network printers)
- 📱 Easy to integrate with other applications

## Quick Start

### Docker (Recommended for Network Printers, USB on Linux only)

1. **Configure your printer:**

   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` for your printer:**

   **For Network Printer (recommended):**

   ```bash
   PRINTER_NETWORK_IP=10.0.0.237  # Your printer's IP
   PRINTER_NETWORK_PORT=9100      # Usually 9100
   ```

   **For USB Printer (Linux only):**

   ```bash
   # Find your printer's USB IDs with: lsusb
   PRINTER_VENDOR_ID=0x20d1
   PRINTER_PRODUCT_ID=0x7008
   ```

3. **Run with Docker Compose:**

   ```bash
   docker-compose up -d
   ```

4. **Test the API:**
   ```bash
   curl -X POST http://localhost:3000/print-todo \
     -H "Content-Type: application/json" \
     -d '{
       "title": "Test the printer setup",
       "assignee": "John Doe",
       "description": "Make sure the printer is working correctly"
     }'
   ```

5. **Access the Web UI:**
   - Main UI: http://localhost:3000
   - Custom Editor: http://localhost:3000/editor.html
   - Kids Page: http://localhost:3000/kids.html

### Local Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment:**

   ```bash
   cp .env.example .env
   # Edit .env with your printer settings
   ```

3. **Run the server:**
   ```bash
   npm start
   ```
   Or use the alias:
   ```bash
   npm run server
   ```

## Web UI

The server includes three web interfaces:

### Main UI (`/` or `/index.html`)
- Print TODO tickets with a simple form
- Print shopping lists
- Links to custom editor and kids page

### Custom Editor (`/editor.html`)
- **Drag-and-drop interface** for building custom print layouts
- **Element palette** with:
  - 📝 Titles (with size, alignment, bold, underline, invert options)
  - 📄 Text blocks (with formatting options)
  - 📋 Lists (bullet, checkbox, or numbered)
  - 🖼️ Images (upload and auto-optimize)
  - 😀 Emojis (visual picker or hex code)
  - ➖ Dividers
  - ⬜ Spacers
- **Reorder elements** by dragging within the workspace
- **Edit properties** in the properties panel
- **Real-time preview** of your document

### Kids Page (`/kids.html`)
- ⭐ **Reward Charts** - Customizable star charts
- 🏷️ **Name Tags** - Simple name tags
- ❌⭕ **Tic-Tac-Toe** - Printable game boards
- 🏆 **Certificates** - Achievement certificates
- ✅ **Checklists** - Simple checklists
- 😂 **Jokes** - Random kid-friendly jokes
- 🎨 **Drawing Prompts** - Creative drawing ideas

## API Endpoints

### POST /print-todo

Print a TODO ticket.

**Request Body:**

```json
{
  "title": "Fix the login bug", // Required: Main task title
  "assignee": "John Doe", // Optional: Person assigned
  "description": "Users cannot login...", // Optional: Task details
  "copies": 2 // Optional: Number of copies to print (1-100, default: 1)
}
```

**Response:**

```json
{
  "success": true,
  "message": "Todo ticket printed successfully (2 copies)",
  "ticket": {
    "title": "Fix the login bug",
    "assignee": "John Doe",
    "description": "Users cannot login...",
    "copies": 2,
    "timestamp": "2024-01-15T10:30:00.000Z"
  }
}
```

### POST /api/print-shopping-list

Print a shopping list.

**Request Body:**

```json
{
  "title": "Grocery Shopping", // Optional: List title (default: "Shopping List")
  "items": [ // Required: Array of items
    "Milk",
    "Bread",
    { "name": "Apples", "quantity": "2 lbs" },
    { "name": "Eggs", "quantity": "1 dozen" }
  ],
  "copies": 1 // Optional: Number of copies (1-100, default: 1)
}
```

### POST /api/print-custom

Print a custom document from element definitions.

**Request Body:**

```json
{
  "elements": [ // Required: Array of element definitions
    {
      "type": "title",
      "text": "Custom Document",
      "size": "large",
      "align": "center",
      "bold": true,
      "underline": false,
      "invert": false
    },
    {
      "type": "divider",
      "character": "-"
    },
    {
      "type": "text",
      "text": "This is a custom document with multiple elements.",
      "size": "normal",
      "align": "left",
      "bold": false,
      "underline": false
    },
    {
      "type": "list",
      "items": ["Item 1", "Item 2", "Item 3"],
      "style": "bullet"
    },
    {
      "type": "emoji",
      "code": "1F600",
      "size": "large"
    },
    {
      "type": "image",
      "data": "data:image/jpeg;base64,...",
      "width": 384
    },
    {
      "type": "spacer",
      "height": 2
    }
  ],
  "copies": 1 // Optional: Number of copies (1-100, default: 1)
}
```

**Element Types:**
- `title` - Large title text (sizes: small, normal, large, xlarge)
- `text` - Regular text block (sizes: small, normal)
- `list` - Bullet, checkbox, or numbered list
- `image` - Base64-encoded image (auto-optimized for thermal printing)
- `emoji` - Emoji by Unicode hex code
- `divider` - Horizontal divider line
- `spacer` - Vertical spacing

### POST /api/print-kids

Print kid-friendly content.

**Request Body:**

```json
{
  "type": "reward-chart", // Required: Type of printout
  "options": { // Optional: Options vary by type
    "name": "Alex",
    "stars": 5
  },
  "copies": 1 // Optional: Number of copies (1-100, default: 1)
}
```

**Available Types:**
- `reward-chart` - Options: `name` (string), `stars` (number, 1-20)
- `name-tag` - Options: `name` (string)
- `tic-tac-toe` - Options: `player1` (string), `player2` (string)
- `certificate` - Options: `name` (string), `achievement` (string)
- `checklist` - Options: `title` (string), `items` (array of strings)
- `joke` - Options: none (random joke)
- `drawing-prompt` - Options: `prompt` (string)

### GET /health

Check server and printer status.

### GET /printer-status

Get detailed printer connection information.

### GET /

API documentation and usage examples

## Configuration

Configure your printer in the `.env` file. Choose either USB or Network mode:

#### USB Mode

- `PRINTER_VENDOR_ID`: USB Vendor ID (hex format, e.g., `0x20d1`)
- `PRINTER_PRODUCT_ID`: USB Product ID (hex format, e.g., `0x7008`)

#### Network Mode

- `PRINTER_NETWORK_IP`: Network printer IP address
- `PRINTER_NETWORK_PORT`: Network printer port (default: 9100)

## Examples

### Using curl

```bash
# Simple ticket with just a title
curl -X POST http://localhost:3000/print-todo \
  -H "Content-Type: application/json" \
  -d '{"title":"Review pull request #123"}'

# Full ticket with assignee and description
curl -X POST http://localhost:3000/print-todo \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Fix login bug",
    "assignee": "John Doe",
    "description": "Users are unable to login with special characters in their passwords"
  }'
```

### Using the test client

```bash
# Simple ticket
npm run test-client -- "Fix login bug"

# With assignee
npm run test-client -- "Fix login bug" "John Doe"

# Full ticket
npm run test-client -- "Fix login bug" "John Doe" "Users cannot login with special chars"
```

Or run directly:
```bash
node scripts/test-client.js "Fix login bug"
```

### Using JavaScript fetch

**Print TODO Ticket:**
```javascript
const response = await fetch("http://localhost:3000/print-todo", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    title: "Update documentation",
    assignee: "Alice Smith",
    description: "Add API documentation for the new endpoints",
    copies: 1
  }),
});

const result = await response.json();
console.log(result);
```

**Print Shopping List:**
```javascript
const response = await fetch("http://localhost:3000/api/print-shopping-list", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    title: "Grocery Shopping",
    items: [
      "Milk",
      "Bread",
      { name: "Apples", quantity: "2 lbs" }
    ],
    copies: 1
  }),
});
```

**Print Custom Document:**
```javascript
const response = await fetch("http://localhost:3000/api/print-custom", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    elements: [
      { type: "title", text: "My Document", size: "large", align: "center" },
      { type: "divider" },
      { type: "text", text: "This is a custom document!" },
      { type: "emoji", code: "1F600", size: "normal" }
    ],
    copies: 1
  }),
});
```

**Print Kid-Friendly Content:**
```javascript
const response = await fetch("http://localhost:3000/api/print-kids", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    type: "reward-chart",
    options: { name: "Alex", stars: 5 },
    copies: 1
  }),
});
```

## Docker Notes

### Recommended: Network Mode

For best compatibility across all platforms, use network-connected printers:

1. Configure your printer for network access
2. Set `PRINTER_NETWORK_IP` in your `.env` file
3. Run with Docker: `docker-compose up -d`

### USB Mode Limitations

⚠️ **USB passthrough has platform-specific limitations:**

- **Linux**: Full USB support with privileged mode
- **macOS/Windows**: USB passthrough not supported with Docker Desktop due to virtualization

**For USB printers on macOS/Windows:**

1. Run natively: `npm start`
2. Use a Linux host for Docker deployment
3. Convert to network printer (recommended)

## Troubleshooting

### Printer Not Found

1. Ensure printer is powered on and connected
2. For USB: Check USB IDs with `lsusb`
3. For Network: Verify IP address is reachable
4. Check your `.env` configuration

### Print Quality

- Ensure printer has paper loaded
- Check paper width matches expectations

### Large Images

- Images are automatically resized and optimized for thermal printing
- Maximum recommended image size: 5MB before upload
- Images are converted to grayscale and 1-bit (black/white) for best thermal printing results

### Emoji Support

- Use the visual emoji picker in the custom editor, or
- Enter Unicode hex codes (e.g., `1F600` for 😀)
- Emojis are automatically converted to ASCII representations for thermal printers

## Project Structure

```
escpos-receipt-printer/
├── src/
│   ├── server.js              # Main server entry point
│   ├── app.js                 # Express app configuration
│   ├── index.js               # Main exports
│   ├── config/
│   │   └── printer.config.js  # Printer configuration
│   ├── printer/
│   │   ├── ReceiptPrinter.js  # Main printer class
│   │   ├── templates/         # Print templates
│   │   │   ├── TodoTicketTemplate.js
│   │   │   ├── ShoppingListTemplate.js
│   │   │   ├── GenericTemplate.js
│   │   │   ├── KidFriendlyTemplate.js
│   │   │   └── ElementRenderer.js
│   │   └── utils/             # Utility functions
│   │       ├── textUtils.js
│   │       ├── emojiConverter.js
│   │       └── imageProcessor.js
│   ├── routes/                # API route handlers
│   │   ├── index.js
│   │   ├── health.js
│   │   ├── status.js
│   │   ├── print.js
│   │   ├── shopping.js
│   │   ├── custom.js
│   │   └── kids.js
│   └── middleware/
│       └── printerStatus.js   # Printer connection middleware
├── scripts/
│   ├── printer.js            # Simple CLI print utility
│   └── test-client.js         # Test client for the API
├── public/
│   ├── index.html             # Main web UI
│   ├── editor.html            # Custom drag-and-drop editor
│   └── kids.html              # Kids-friendly print page
├── package.json
├── Dockerfile
└── docker-compose.yml
```

## Related Files

- `src/server.js` - Main server entry point
- `src/app.js` - Express application setup
- `src/printer/ReceiptPrinter.js` - Main printer class
- `scripts/printer.js` - Simple CLI print test utility
- `scripts/test-client.js` - Test client for trying the API
- `public/index.html` - Main web UI for printing tickets
- `public/editor.html` - Custom drag-and-drop print editor
- `public/kids.html` - Kids-friendly print page
