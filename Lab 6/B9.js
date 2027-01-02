// 9. Write a program that checks if the file config.json exists in the current directory
// using fs.existsSync() and prints the result.

const fs = require("fs");
if (fs.existsSync("config.json")) {
  console.log("Config file is exist");
} else {
  console.log("Config file is not exist");
}

// The method fs.existsSync() is used to check whether a file or folder exists.
// It returns true if the specified file or folder exists.
// It returns false if the specified file or folder does not exist.
// It is a synchronous method, so it does not use a callback function.
// Ex: It checks whether config.json exists in the current directory and prints true or false.
