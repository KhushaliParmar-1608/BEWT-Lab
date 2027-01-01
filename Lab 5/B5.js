// 5. Create a new URL object with base, then append pathname and query, also print
// the final URL.

const url = require("url");
const myURL = new URL("https://www.darshan.ac.in");
myURL.pathname = "/abcd.js";

myURL.searchParams.append("id", "101");
myURL.searchParams.append("name", "khushali");

console.log("Final URL:", myURL.href);
