# tiny-logger-pretty

Tiny color logger without dependencies.

## Install

```bash
npm i tiny-logger-pretty
```

## Usage

```js
const { createLogger } = require("tiny-logger-pretty");

const log = createLogger({
  transport: "both",
  filePath: "logs/app.log",
});

log.info("Hello");
```
