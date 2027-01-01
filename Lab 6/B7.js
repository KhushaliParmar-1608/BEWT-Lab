// 7. Write a program to list all files in a folder called documents/ using fs.readdir()
// and print the file names one by one.

const fs = require("fs");
fs.readdir("my-data", (err, files) => {
  if (err) {
    console.log("Unable to read directory: ");
    return;
  }
  files.map((File) => {
    console.log(File);
  });
});

// The method fs.readdir() is used to read the contents of a folder.
// It returns the names of all files and folders available inside the given directory.
// It is an asynchronous method, so it uses a callback function.
// It gives an error if the specified folder does not exist.
// Ex: If the documents folder contains file1.txt and file2.txt, this method displays both file names.
