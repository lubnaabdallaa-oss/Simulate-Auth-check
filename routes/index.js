// routes/index.js
const express = require('express');
const authorizeRoles = require('../authorizeRoles'); // middleware

const router = express.Router();

// Protected route: only Manager and Procurement Officer can access
router.get('/sales', authorizeRoles("Manager" , "Procurement Officer"), (req, res) => {
  res.json({ message: `Sales data accessible to ${req.headers['role']}` });

});

// Example: multiple roles allowed
router.get('/reports', authorizeRoles("Procurement Officer", "Manager"), (req, res) => {
  res.json({ message: "Reports accessible to Procurement Officer or Manager" });
});

module.exports = router;