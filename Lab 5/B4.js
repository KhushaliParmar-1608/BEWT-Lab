// 4. Write a program that parses the given URL, Print protocol, hostname, pathname,
// and query parameters separately.

const url = require("url");
const address = "https://www.darshan.ac.in/abcd.js?id=101&name=khushali";
const parsedURL = new URL(address);
console.log("Protocol:", parsedURL.protocol);
console.log("Hostname:", parsedURL.hostname);
console.log("Pathname:", parsedURL.pathname);

console.log("Query Parameters:");
console.log("ID:", parsedURL.searchParams.get("id"));
console.log("Name:", parsedURL.searchParams.get("name"));
