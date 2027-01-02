// 10. Write a program using fs.watch() to monitor changes in watchme.txt. Whenever
// file content changes, print: “File Changed”

const fs = require("fs");
console.log("Watching demo.txt for edits... (Press Ctrl+C to stop)");
fs.watch("watchme.txt", (eventType, filename) => {
  if (eventType === "change") {
    console.log(`Detected change in: ${filename}`);
  }
});
