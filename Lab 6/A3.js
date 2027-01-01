// 3. Create a program that writes the text into a file named output.txt.

const fs = require("fs");
fs.writeFile(
  "output.txt",
  "This is write method and this contant write usuing fs.writes method",
  (err) => {
    if (err) {
      console.log("File not written successfully");
      return;
    }
    console.log("File written successfully");
  },
);

// The method fs.writeFile is write given contant in file.
// In this method if file is not availabe than it will create new file and then write contant.
//If contant in this file then this method override new contant in availabe file
//Ex: in file output.taxt contant hello is availabe and we execute this progtam "this is..." contant override hello
