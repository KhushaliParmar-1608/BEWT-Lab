// 5. Write a program to delete a file named temp.txt using fs.unlink() and display
// success or error.

const fs = require("fs");
fs.unlink("temp.txt", (err) => {
  if (err) {
    console.log("File is not delete ");
    return;
  }
  console.log("File id delete ");
});

// The method fs.unlink() is used to delete a file.
// It deletes the specified file from the system.
// If the file does not exist, it gives an error.
// It is an asynchronous method, so it uses a callback function.
// Ex: If temp.txt is available, this method deletes the file and displays a success message.
