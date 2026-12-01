const path = require("path");

const filePath = path.join("files","student","data.txt");
console.log(filePath);
console.log(path.basename(filePath));
console.log(path.dirname(filePath));
console.log(path.extname(filePath));
console.log(path.parse(filePath));
console.log(path.resolve(filePath));
console.log(__dirname);
console.log(__filename);