const fs = require("fs");

function readFileCustom(path) {
  const data = fs.readFileSync(path);
  return JSON.parse(data);
}

function writeFileCustom(path, data) {
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
}

module.exports = { readFileCustom, writeFileCustom };