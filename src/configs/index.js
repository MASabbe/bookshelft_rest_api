const Dotenv = require('dotenv');
Dotenv.config({ quiet: true });
const ENV = process.env.NODE_ENV || 'development';
const PORT = process.env.SERVER_PORT;
const HOST = process.env.SERVER_HOST;
const JWT_SECRET = process.env.JWT_SECRET;
module.exports = {
  ENV,
  PORT,
  HOST,
  JWT_SECRET,
};
