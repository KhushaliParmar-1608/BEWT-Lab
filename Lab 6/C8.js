// 8. Write a program that copies a file named source.txt to a new file named
// backup.txt using fs.copyFile().

const fs = require("fs");
fs.copyFile("source.txt", "backup.txt", (err) => {
  if (err) {
    console.log("We don't copy this file");
    return;
  }
  console.log("File Copied ");
});

// The method fs.copyFile() is used to copy the content of one file into another file.
// It takes the source file name and destination file name as parameters.
// If soutce file is not exist it will gives error.
// It creates a new file if the destination file does not exist.
// It is an asynchronous method, so it uses a callback function.
// Ex: It copies the content of source.txt into backup.txt without deleting the source file.
