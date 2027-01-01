// 3. Write a program to fix the path="//folder//subfolder////file.txt" using
// path.normalize() and display the clean normalised path.
const path = require("path");
const p1 = "//folder//subfolder////file.txt";
const normlizepath = path.join(p1);
console.log("Normlize path : ", normlizepath);
