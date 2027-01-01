// 2. Use fs.readFileSync() to read info.txt and print the content, Compare execution
// with the asynchronous version.

const fs = require("fs");
try {
  const data = fs.readFileSync("info.txt", "utf8");
  console.log("File contant: ");
  console.log(data);
} catch (err) {
  console.log("File is not read ");
}
console.log("Hello World");

//The method fs.readFileSync() is read file Synchronously
//If file is not availabe then it will gives error
// In synchronous file reading in this program frist print file contant and then print "Hello World"
