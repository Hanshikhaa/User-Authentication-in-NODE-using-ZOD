// db/couch.js
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const nano = require("nano");

// CouchDB connection
const COUCHDB_URL =
  process.env.COUCHDB_URL ||
  "https://ruler:ruler@192.168.57.254:5984/";

const nanoInstance = nano(COUCHDB_URL);

// Use database
const db = nanoInstance.db.use("hanshi_468");

module.exports = db;
