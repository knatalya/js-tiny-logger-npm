# tiny-logger-pretty

Tiny color logger without dependencies.

## Install
Copy file logger.js and connect him.

## Usage

```js
const { createLogger } = require("./logger");

// Консольный логгер
const logger = createLogger({
  level: "debug",
  transport: "console",
});

logger.info("Server started");
logger.warn("Low disk space");
logger.error("Database failed");
logger.debug("Debugging details");
```


