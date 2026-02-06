const { wrapText, formatTimestamp } = require("../utils/textUtils");

/**
 * Template for kid-friendly printouts
 */
class KidFriendlyTemplate {
  constructor(printer) {
    this.printer = printer;
  }

  /**
   * Print a reward chart
   * @param {string} name - Child's name
   * @param {number} stars - Number of stars to show
   */
  printRewardChart(name, stars = 5) {
    this.printer.clear();
    this.printer.alignCenter();
    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.invert(true);
    this.printer.println(" REWARD CHART ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();

    this.printer.alignLeft();
    this.printer.drawLine();
    this.printer.newLine();

    this.printer.setTextSize(1, 2);
    this.printer.bold(true);
    this.printer.alignCenter();
    this.printer.println(name || "You");
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();

    this.printer.alignLeft();
    this.printer.println("Earn stars for good behavior!");
    this.printer.newLine();

    // Print stars
    for (let i = 0; i < stars; i++) {
      this.printer.alignCenter();
      this.printer.println("[ ] ⭐");
      this.printer.newLine();
    }

    this.printer.alignCenter();
    this.printer.drawLine();
    this.printer.cut();
  }

  /**
   * Print a name tag
   * @param {string} name - Name to print
   */
  printNameTag(name) {
    this.printer.clear();
    this.printer.alignCenter();
    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.invert(true);
    this.printer.println(" HELLO! ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.newLine();
    this.printer.newLine();

    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.println(name || "Friend");
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();
    this.printer.newLine();

    this.printer.drawLine();
    this.printer.cut();
  }

  /**
   * Print a tic-tac-toe game
   * @param {string} player1 - First player name
   * @param {string} player2 - Second player name
   */
  printTicTacToe(player1 = "Player 1", player2 = "Player 2") {
    this.printer.clear();
    this.printer.alignCenter();
    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.invert(true);
    this.printer.println(" TIC-TAC-TOE ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();

    this.printer.alignLeft();
    this.printer.drawLine();
    this.printer.newLine();

    this.printer.setTextSize(1, 1);
    this.printer.bold(true);
    this.printer.println(`${player1}: X`);
    this.printer.println(`${player2}: O`);
    this.printer.bold(false);
    this.printer.newLine();

    // Draw game board
    this.printer.alignCenter();
    this.printer.println("   |   |   ");
    this.printer.println("---+---+---");
    this.printer.println("   |   |   ");
    this.printer.println("---+---+---");
    this.printer.println("   |   |   ");
    this.printer.newLine();

    this.printer.alignLeft();
    this.printer.drawLine();
    this.printer.cut();
  }

  /**
   * Print an achievement certificate
   * @param {string} name - Child's name
   * @param {string} achievement - What they achieved
   */
  printCertificate(name, achievement) {
    this.printer.clear();
    this.printer.alignCenter();
    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.invert(true);
    this.printer.println(" CERTIFICATE ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.newLine();

    this.printer.alignLeft();
    this.printer.drawLine();
    this.printer.newLine();

    this.printer.alignCenter();
    this.printer.setTextSize(1, 1);
    this.printer.println("This certifies that");
    this.printer.newLine();

    this.printer.setTextSize(1, 2);
    this.printer.bold(true);
    this.printer.println(name || "You");
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();

    this.printer.setTextSize(1, 1);
    this.printer.println("has achieved");
    this.printer.newLine();

    this.printer.setTextSize(1, 2);
    this.printer.bold(true);
    const wrapped = wrapText(achievement || "Something Awesome", 20);
    wrapped.split("\n").forEach((line) => {
      this.printer.println(line);
    });
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();
    this.printer.newLine();

    this.printer.drawLine();
    this.printer.cut();
  }

  /**
   * Print a simple checklist
   * @param {string} title - Checklist title
   * @param {Array<string>} items - List of items
   */
  printChecklist(title, items) {
    this.printer.clear();
    this.printer.alignCenter();
    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.invert(true);
    this.printer.println(" CHECKLIST ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();

    this.printer.alignLeft();
    this.printer.drawLine();
    this.printer.newLine();

    if (title) {
      this.printer.setTextSize(1, 2);
      this.printer.bold(true);
      this.printer.alignCenter();
      this.printer.println(title);
      this.printer.bold(false);
      this.printer.setTextNormal();
      this.printer.newLine();
    }

    this.printer.alignLeft();
    this.printer.setTextSize(1, 1);
    (items || []).forEach((item) => {
      this.printer.println(`[ ] ${item}`);
    });
    this.printer.newLine();

    this.printer.drawLine();
    this.printer.cut();
  }

  /**
   * Print a simple joke
   */
  printJoke() {
    const jokes = [
      { q: "What do you call a sleeping bull?", a: "A bull-dozer!" },
      { q: "Why did the math book look so sad?", a: "Because it had too many problems!" },
      { q: "What's a cat's favorite color?", a: "Purr-ple!" },
      { q: "Why don't eggs tell jokes?", a: "They'd crack each other up!" },
      { q: "What do you call a bear with no teeth?", a: "A gummy bear!" },
      { q: "Why did the kid bring a ladder to school?", a: "Because they wanted to go to high school!" },
      { q: "What's a robot's favorite snack?", a: "Computer chips!" },
      { q: "Why did the cookie go to the doctor?", a: "Because it felt crumbly!" },
    ];

    const joke = jokes[Math.floor(Math.random() * jokes.length)];

    this.printer.clear();
    this.printer.alignCenter();
    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.invert(true);
    this.printer.println(" JOKE TIME! ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();

    this.printer.alignLeft();
    this.printer.drawLine();
    this.printer.newLine();

    this.printer.setTextSize(1, 1);
    this.printer.bold(true);
    this.printer.println("Q:");
    this.printer.bold(false);
    const wrappedQ = wrapText(joke.q, 26);
    wrappedQ.split("\n").forEach((line) => {
      this.printer.println(`  ${line}`);
    });
    this.printer.newLine();

    this.printer.bold(true);
    this.printer.println("A:");
    this.printer.bold(false);
    const wrappedA = wrapText(joke.a, 26);
    wrappedA.split("\n").forEach((line) => {
      this.printer.println(`  ${line}`);
    });
    this.printer.newLine();

    this.printer.drawLine();
    this.printer.cut();
  }

  /**
   * Print a simple drawing prompt
   * @param {string} prompt - Drawing prompt
   */
  printDrawingPrompt(prompt) {
    this.printer.clear();
    this.printer.alignCenter();
    this.printer.setTextSize(2, 2);
    this.printer.bold(true);
    this.printer.invert(true);
    this.printer.println(" DRAW THIS! ");
    this.printer.invert(false);
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();

    this.printer.alignLeft();
    this.printer.drawLine();
    this.printer.newLine();

    this.printer.setTextSize(1, 2);
    this.printer.bold(true);
    this.printer.alignCenter();
    const wrapped = wrapText(prompt || "Something amazing!", 20);
    wrapped.split("\n").forEach((line) => {
      this.printer.println(line);
    });
    this.printer.bold(false);
    this.printer.setTextNormal();
    this.printer.newLine();
    this.printer.newLine();

    // Add some space for drawing
    for (let i = 0; i < 5; i++) {
      this.printer.newLine();
    }

    this.printer.drawLine();
    this.printer.cut();
  }
}

module.exports = KidFriendlyTemplate;

