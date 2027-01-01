// 6. Write a program that creates a folder named my-data using fs.mkdir(). If the
// folder already exists, show an appropriate message.

const fs = require("fs");
fs.mkdir("my-data", (err) => {
  if (err) {
    if (err.code === EEXIST) {
      console.log("Folder is aleadey exists ");
    } else {
      console.log("Error!!!");
    }
    return;
  }
  console.log("Folder is created");
});

// The method fs.mkdir() is used to create a new folder (directory).
// It creates a folder with the given name.
// If the folder already exists, it gives an error.
// It is an asynchronous method, so it uses a callback function.
// If we gives filename as argument then it will fives error
// Ex: If we create a folder named "my-data" and it already exists, it displays an appropriate message.
