const fs = require("fs");
const path = require("path");

const COLORS = {
  reset: "\x1b[0m",
  gray: "\x1b[90m",
  blue: "\x1b[34m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
};

const LEVELS = {
  info: { color: COLORS.blue, emoji: "ℹ️" },
  warn: { color: COLORS.yellow, emoji: "⚠️" },
  error: { color: COLORS.red, emoji: "❌" },
  debug: { color: COLORS.gray, emoji: "🐛" },
};

const LEVEL_PRIORITY = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

function useColors() {
  return process.stdout.isTTY;
}

function color(text, color) {
  if (!useColors()) return text;
  return color + text + COLORS.reset;
}

function formatTime() {
  return new Date().toISOString();
}

class Logger {
  constructor(options = {}) {
    this.level = options.level || "info";
    this.transport = options.transport || "console"; 
    this.filePath = options.filePath || "app.log";

    if (this.transport === "file" || this.transport === "both") {
      this.ensureLogFile();
    }
  }

  ensureLogFile() {
    const fullPath = path.resolve(this.filePath);
    const dir = path.dirname(fullPath);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(fullPath)) {
      fs.writeFileSync(fullPath, "");
    }
  }

  shouldLog(level) {
    return (
      LEVEL_PRIORITY[level] <=
      LEVEL_PRIORITY[this.level]
    );
  }

  formatConsole(level, message) {
    const cfg = LEVELS[level];

    const time = color(formatTime(), COLORS.gray);
    const levelStr = color(
      `${cfg.emoji} ${level.toUpperCase()}`,
      cfg.color
    );

    return `[${time}] ${levelStr} ${message}`;
  }

  formatFile(level, message) {
    return `[${formatTime()}] [${level.toUpperCase()}] ${message}`;
  }

  writeToFile(line) {
    fs.appendFileSync(this.filePath, line + "\n");
  }

  log(level, message) {
    if (!this.shouldLog(level)) return;

    if (this.transport === "console" || this.transport === "both") {
      console.log(this.formatConsole(level, message));
    }

    if (this.transport === "file" || this.transport === "both") {
      this.writeToFile(this.formatFile(level, message));
    }
  }

  info(msg) {
    this.log("info", msg);
  }

  warn(msg) {
    this.log("warn", msg);
  }

  error(msg) {
    this.log("error", msg);
  }

  debug(msg) {
    this.log("debug", msg);
  }
}

function createLogger(options) {
  return new Logger(options);
}

module.exports = { createLogger };
