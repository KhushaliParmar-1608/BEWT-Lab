// 4. Create a program that appends the text into a file named output.txt.

const fs = require("fs");
fs.appendFile("output.txt", "This is append contant", (err) => {
  if (err) {
    console.log("Contant is not append");
    return;
  }
  console.log("Contant is append in file");
});

// The method fs.appendFile() is used to add new content at the end of a file.
// If the file is not available, this method creates a new file and then adds content.
// If content is already available in the file, this method does not overwrite old content.
// It keeps the old content safe and adds new content after it.
// Ex: If output.txt contains "Hello" and we execute this program with "This is append contant", the final content will be:
// Hello
// This is append contant
