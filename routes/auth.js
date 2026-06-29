const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { getAdmin } = require('../db/database');

// POST login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const admin = getAdmin();
  if (!admin || admin.username !== username) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const valid = bcrypt.compareSync(password, admin.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  req.session.loggedIn = true;
  req.session.username = username;
  res.json({ success: true, username });
});

// POST logout
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// GET session check
router.get('/me', (req, res) => {
  if (req.session && req.session.loggedIn) {
    return res.json({ loggedIn: true, username: req.session.username });
  }
  res.json({ loggedIn: false });
});

module.exports = router;
