const express = require('express');
const protectedRoutes = require('./routes'); // routes/index.js should export a router

const app = express();

app.use(express.json());
app.use('/api', protectedRoutes); // mount protected routes under /api

module.exports = app;