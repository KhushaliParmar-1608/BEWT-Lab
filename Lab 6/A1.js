// 1. Write a Node.js program that uses fs.readFile() to read a file named data.txt
// asynchronously and print its content on the console.

const fs = require("fs");
fs.readFile("data.txt", "utf8", (err, data) => {
  if (err) {
    console.log("File is not read : ", err);
    return;
  }
  console.log("File Contant :");
  console.log(data);
});
console.log("Hello world");

// In fs.readFile method read the existing file Asynchronously.
// if file is not exists then it will gives error.
// In Asynchronously read in this code frist output is "Hello world" and then file contant.
