const express = require('express');
const bodyParser = require('body-parser');
const logger = require('./middleware/logger');
const routes = require('./routes/index');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(logger);

// Routes
routes(app);

// Serve static files
app.use(express.static('public'));

module.exports = app;